// planelite lite/assets/gallo.js

if (!window.Assets) window.Assets = {};

if (!Assets.gallo) {
    Assets.gallo = new Image();
    const galloSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <line x1="45" y1="70" x2="40" y2="85" stroke="#d35400" stroke-width="3" stroke-linecap="round"/>
        <line x1="55" y1="70" x2="60" y2="85" stroke="#d35400" stroke-width="3" stroke-linecap="round"/>
        <path d="M 30 60 L 5 30 L 25 45 Z" fill="#2980b9"/>
        <path d="M 25 65 L 0 40 L 20 50 Z" fill="#27ae60"/>
        <ellipse cx="50" cy="55" rx="25" ry="20" fill="#c0392b" transform="rotate(-10 50 55)"/>
        <path d="M 40 50 Q 60 30 70 55 Q 50 75 30 60 Z" fill="#e67e22"/>
        <circle cx="75" cy="30" r="13" fill="#c0392b"/>
        <polygon points="85,30 98,33 84,36" fill="#f1c40f"/>
        <circle cx="78" cy="27" r="2.5" fill="#111"/>
        <path d="M 65 15 Q 75 0 85 15 Z" fill="#e74c3c"/>
        <path d="M 70 40 Q 80 55 75 60 Z" fill="#e74c3c"/>
        <path d="M 60 42 Q 70 48 65 55" stroke="#95a5a6" stroke-width="2" fill="none" opacity="0.5"/>
    </svg>`;
    Assets.gallo.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(galloSvg);
}

class Gallo {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.z = 0;
        this.size = size || 20;
        this.type = 'enemy'; 
        this.solid = false;
        this.collectable = false;
        
        this.maxHealth = 2;
        this.health = 2;
        this.active = true;
        this.dying = false;
        this.deathTimer = 1.0;
        
        this.speed = 0.7;
        this.fleeSpeed = 2.6;
        this.targetX = x;
        this.targetY = y;
        
        this.state = 'IDLE'; 
        this.stateTimer = Math.random() * 100 + 50;
        this.moveTimer = 0;
        this.facingRight = Math.random() > 0.5;

        // Cortejo
        this.matingCooldown = 1500 + Math.random() * 1000;
        this.courtshipTimer = 0;
        this.mateTarget = null;

        // Modelo 3D Básico
        this.mesh = new THREE.Group();
        const matBody = new THREE.MeshLambertMaterial({ color: 0xc0392b });
        const matCrest = new THREE.MeshLambertMaterial({ color: 0xe74c3c });
        
        const bodyGeo = new THREE.SphereGeometry(4, 8, 8);
        const body = new THREE.Mesh(bodyGeo, matBody);
        body.position.y = 4;
        body.castShadow = true;
        this.mesh.add(body);

        const crestGeo = new THREE.BoxGeometry(1.5, 3, 3.5);
        const crest = new THREE.Mesh(crestGeo, matCrest);
        crest.position.set(2, 7, 0);
        this.mesh.add(crest);

        const tailGeo = new THREE.BoxGeometry(3, 3, 1.5);
        const tail = new THREE.Mesh(tailGeo, new THREE.MeshLambertMaterial({ color: 0x2980b9 }));
        tail.position.set(-3, 5, 0);
        this.mesh.add(tail);

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') scene.add(this.mesh);
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y - this.z);

        if (this.dying) {
            ctx.globalAlpha = Math.max(0, this.deathTimer);
            let scaleDeath = 1 + (1 - this.deathTimer) * 0.3;
            ctx.scale(scaleDeath, scaleDeath);
        }

        let shadowScale = Math.max(0.2, 1 - (this.z / 100));
        ctx.fillStyle = `rgba(0, 0, 0, ${0.3 * shadowScale})`;
        ctx.beginPath();
        ctx.ellipse(0, 5 + this.z, (this.size / 1.5) * shadowScale, (this.size / 2.5) * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();

        if (!this.facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.gallo && Assets.gallo.complete) {
            const renderSize = this.size * 2;
            
            if (this.state === 'IDLE') {
                let peck = Math.sin(Date.now() * 0.006) > 0.8 ? Math.PI / 4 : 0;
                ctx.rotate(peck);
                ctx.drawImage(Assets.gallo, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            } else if (this.state === 'WALK' || this.state === 'FLEE') {
                let wobble = Math.sin(this.moveTimer * 2.5) * 0.15;
                ctx.rotate(wobble);
                ctx.drawImage(Assets.gallo, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            } else if (this.state === 'COURTSHIP') {
                ctx.drawImage(Assets.gallo, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            }
        } else {
            ctx.fillStyle = '#c0392b';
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

        if (this.dying) {
            this.deathTimer -= 0.05;
            if (this.deathTimer <= 0) {
                this.active = false;
                if (Math.random() > 0.2 && (!isMultiplayerActive || isHost)) {
                    if (typeof spawnEntityNetworked === 'function') {
                        spawnEntityNetworked('Meat', this.x, this.y, {size: 10});
                    } else {
                        worldEntities.push(new Meat(this.x, this.y, 10));
                    }
                }
            }
            return; 
        }

        if (this.health <= 0) {
            this.dying = true;
            this.mesh.visible = false;
            return;
        }

        if (this.matingCooldown > 0) this.matingCooldown--;

        if (this.state === 'COURTSHIP') {
            if (!this.mateTarget || !this.mateTarget.active || this.mateTarget.state !== 'COURTSHIP') {
                this.state = 'IDLE'; 
                this.z = 0;
            } else {
                this.facingRight = this.mateTarget.x > this.x;
                this.z = Math.abs(Math.sin(this.courtshipTimer * 0.3)) * 10; 
                this.courtshipTimer--;
            }
        }

        let terrainCurrent = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);

        if (distToPlayer < 150 && this.state !== 'COURTSHIP') {
            this.state = 'FLEE';
            let dx = this.x - player.x;
            let dy = this.y - player.y;
            let len = Math.hypot(dx, dy);
            if (len === 0) { dx = 1; dy = 0; len = 1; }
            
            this.targetX = this.x + (dx / len) * 200;
            this.targetY = this.y + (dy / len) * 200;
            this.facingRight = (this.targetX > this.x);
        }

        if (this.state === 'FLEE' || this.state === 'WALK') {
            let currentSpeed = this.state === 'FLEE' ? this.fleeSpeed : this.speed;
            this.moveTimer += 0.2;
            
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);

            if (dist > currentSpeed) {
                let moveX = (dx / dist) * currentSpeed;
                let moveY = (dy / dist) * currentSpeed;
                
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
                this.stateTimer = 100 + Math.random() * 200;
            }
        } else if (this.state !== 'COURTSHIP') {
            this.stateTimer--;
            if (this.stateTimer <= 0) {
                let randAction = Math.random();
                if (randAction < 0.6) {
                    this.state = 'WALK';
                    this.targetX = this.x + (Math.random() - 0.5) * 150;
                    this.targetY = this.y + (Math.random() - 0.5) * 150;
                    this.facingRight = (this.targetX > this.x);
                } else {
                    this.stateTimer = 50 + Math.random() * 100;
                }
            }
        }

        this.mesh.position.set(this.x, terrainCurrent.elevation + this.z, this.y);
        let targetRot = this.facingRight ? Math.PI / 2 : -Math.PI / 2;
        this.mesh.rotation.y += (targetRot - this.mesh.rotation.y) * 0.1;
    }
}