// planelite lite/assets/pollo.js

if (!window.Assets) window.Assets = {};

if (!Assets.pollo) {
    Assets.pollo = new Image();
    const polloSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <line x1="45" y1="70" x2="40" y2="80" stroke="#f39c12" stroke-width="2" stroke-linecap="round"/>
        <line x1="55" y1="70" x2="60" y2="80" stroke="#f39c12" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="50" cy="55" rx="15" ry="12" fill="#f1c40f" transform="rotate(-10 50 55)"/>
        <circle cx="65" cy="40" r="10" fill="#f1c40f"/>
        <polygon points="73,40 80,42 72,44" fill="#e67e22"/>
        <circle cx="68" cy="38" r="1.5" fill="#2c3e50"/>
        <path d="M 40 50 Q 45 55 40 60 Z" fill="#f39c12" opacity="0.5"/>
    </svg>`;
    Assets.pollo.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(polloSvg);
}

class Pollo {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.z = 0;
        this.size = size || 10;
        this.type = 'enemy'; 
        this.solid = false;
        this.collectable = false;
        
        this.health = 1;
        this.active = true;
        
        this.speed = 0.5;
        this.targetX = x;
        this.targetY = y;
        
        this.state = 'IDLE'; 
        this.stateTimer = Math.random() * 100 + 50;
        this.moveTimer = 0;
        this.facingRight = Math.random() > 0.5;

        // Crecimiento (aprox 2 minutos a 60fps)
        this.age = 0;
        this.maxAge = 7200;

        // Modelo 3D Básico
        this.mesh = new THREE.Group();
        const matBody = new THREE.MeshLambertMaterial({ color: 0xf1c40f });
        const bodyGeo = new THREE.SphereGeometry(2, 8, 8);
        const body = new THREE.Mesh(bodyGeo, matBody);
        body.position.y = 2;
        body.castShadow = true;
        this.mesh.add(body);

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') scene.add(this.mesh);
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);

        let shadowScale = Math.max(0.2, 1 - (this.z / 100));
        ctx.fillStyle = `rgba(0, 0, 0, ${0.3 * shadowScale})`;
        ctx.beginPath();
        ctx.ellipse(0, 3, (this.size / 1.5) * shadowScale, (this.size / 2.5) * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.translate(0, -this.z);

        if (!this.facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.pollo && Assets.pollo.complete) {
            const renderSize = this.size * 2;
            let wobble = (this.state === 'WALK') ? Math.sin(this.moveTimer * 3.5) * 0.2 : 0;
            ctx.rotate(wobble);
            ctx.drawImage(Assets.pollo, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
        } else {
            ctx.fillStyle = '#f1c40f';
            ctx.beginPath();
            ctx.ellipse(0, -this.size, this.size/1.5, this.size/2, 0, 0, Math.PI*2);
            ctx.fill();
        }
        
        ctx.restore();
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
            return;
        }

        if (this.health <= 0) {
            this.active = false;
            return;
        }

        // Sistema de Crecimiento
        this.age++;
        if (this.age >= this.maxAge) {
            this.active = false;
            if (typeof isMultiplayerActive === 'undefined' || !isMultiplayerActive || (typeof isHost !== 'undefined' && isHost)) {
                let typeToSpawn = Math.random() > 0.5 ? 'Gallina' : 'Gallo';
                if (typeof spawnEntityNetworked === 'function') {
                    spawnEntityNetworked(typeToSpawn, this.x, this.y, {size: typeToSpawn === 'Gallo' ? 20 : 18});
                } else {
                    if (typeToSpawn === 'Gallo') worldEntities.push(new Gallo(this.x, this.y, 20));
                    else worldEntities.push(new Gallina(this.x, this.y, 18));
                }
            }
            return;
        }

        let terrainCurrent = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);

        if (distToPlayer < 80) {
            this.state = 'WALK';
            let dx = this.x - player.x;
            let dy = this.y - player.y;
            let len = Math.hypot(dx, dy);
            if (len === 0) { dx = 1; dy = 0; len = 1; }
            
            this.targetX = this.x + (dx / len) * 100;
            this.targetY = this.y + (dy / len) * 100;
            this.facingRight = (this.targetX > this.x);
        }

        if (this.state === 'WALK') {
            this.moveTimer += 0.25;
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);

            if (dist > this.speed) {
                let moveX = (dx / dist) * this.speed;
                let moveY = (dy / dist) * this.speed;
                
                let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x + moveX, this.y + moveY) : { elevation: 0 };
                if (terr.elevation >= 0) {
                    this.x += moveX;
                    this.y += moveY;
                } else {
                    this.state = 'IDLE';
                    this.stateTimer = 50;
                }
            } else {
                this.state = 'IDLE';
                this.stateTimer = 50 + Math.random() * 100;
            }
        } else {
            this.stateTimer--;
            if (this.stateTimer <= 0) {
                if (Math.random() < 0.5) {
                    this.state = 'WALK';
                    this.targetX = this.x + (Math.random() - 0.5) * 80;
                    this.targetY = this.y + (Math.random() - 0.5) * 80;
                    this.facingRight = (this.targetX > this.x);
                } else {
                    this.stateTimer = 50 + Math.random() * 100;
                }
            }
        }

        this.mesh.position.set(this.x, terrainCurrent.elevation + this.z, this.y);
        let targetRot = this.facingRight ? Math.PI / 2 : -Math.PI / 2;
        this.mesh.rotation.y += (targetRot - this.mesh.rotation.y) * 0.15;
    }
}