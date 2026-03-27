// planelite lite/assets/paloma.js

if (!Assets.paloma) {
    Assets.paloma = new Image();
    const palomaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <line x1="45" y1="70" x2="40" y2="85" stroke="#e67e22" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="55" y1="70" x2="60" y2="85" stroke="#e67e22" stroke-width="2.5" stroke-linecap="round"/>
        
        <path d="M 20 65 L 5 45 L 25 50 Z" fill="#7f8c8d"/>
        
        <ellipse cx="50" cy="55" rx="25" ry="16" fill="#bdc3c7" transform="rotate(-15 50 55)"/>
        
        <path d="M 40 50 Q 60 40 70 55 Q 50 70 30 60 Z" fill="#95a5a6"/>
        
        <circle cx="75" cy="35" r="11" fill="#bdc3c7"/>
        
        <polygon points="85,35 95,38 84,40" fill="#f39c12"/>
        
        <circle cx="78" cy="32" r="2" fill="#2c3e50"/>
        
        <path d="M 65 38 Q 75 45 70 52" stroke="#8e44ad" stroke-width="3" fill="none"/>
        <path d="M 62 40 Q 72 47 67 54" stroke="#2ecc71" stroke-width="2" fill="none" opacity="0.7"/>
    </svg>`;
    Assets.paloma.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(palomaSvg);
}

class Paloma {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.z = 0; // Eje Z para la altura del vuelo
        this.size = size || 15;
        this.type = 'enemy'; // Usamos enemy para que interactúe con el sistema de daño global
        this.solid = false;
        this.collectable = false;
        
        this.maxHealth = 1;
        this.health = 1;
        this.active = true;
        this.dying = false;
        this.deathTimer = 1.0;
        
        this.speed = 0.8;
        this.flySpeed = 3.5;
        this.targetX = x;
        this.targetY = y;
        
        this.state = 'IDLE'; // Estados: IDLE, WALK, FLY
        this.stateTimer = Math.random() * 100 + 50;
        this.moveTimer = 0;
        this.facingRight = Math.random() > 0.5;

        // Grupo 3D básico para evitar errores en modo inmersivo
        this.mesh = new THREE.Group();
        const mat = new THREE.MeshLambertMaterial({ color: 0xbdc3c7 });
        const bodyGeo = new THREE.SphereGeometry(3, 8, 8);
        const body = new THREE.Mesh(bodyGeo, mat);
        body.position.y = 3;
        body.castShadow = true;
        this.mesh.add(body);

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') scene.add(this.mesh);
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);

        // Muerte (Fade out)
        if (this.dying) {
            ctx.globalAlpha = Math.max(0, this.deathTimer);
            let scaleDeath = 1 + (1 - this.deathTimer) * 0.3;
            ctx.scale(scaleDeath, scaleDeath);
        }

        // Sombra dinámica (se encoge y difumina al volar)
        let shadowScale = Math.max(0.2, 1 - (this.z / 100));
        ctx.fillStyle = `rgba(0, 0, 0, ${0.3 * shadowScale})`;
        ctx.beginPath();
        ctx.ellipse(0, 5, (this.size / 1.5) * shadowScale, (this.size / 2.5) * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();

        // Trasladar la altura visual por el vuelo
        ctx.translate(0, -this.z);

        if (!this.facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.paloma && Assets.paloma.complete) {
            const renderSize = this.size * 2;
            
            // Lógica visual basada en el estado
            if (this.state === 'IDLE') {
                // Picotear el suelo suavemente
                let peck = Math.sin(Date.now() * 0.005) > 0.8 ? Math.PI / 6 : 0;
                ctx.rotate(peck);
                ctx.drawImage(Assets.paloma, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            } else if (this.state === 'WALK') {
                // Bamboleo al caminar
                let wobble = Math.sin(this.moveTimer * 1.5) * 0.1;
                ctx.rotate(wobble);
                ctx.drawImage(Assets.paloma, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            } else if (this.state === 'FLY') {
                // Aleteo rápido (escalado en Y)
                let flap = Math.sin(this.moveTimer * 3) * 0.4 + 0.6; 
                ctx.scale(1, flap);
                // Inclinación hacia arriba al volar
                ctx.rotate(-Math.PI / 8);
                ctx.drawImage(Assets.paloma, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            }
        } else {
            // Fallback genérico
            ctx.fillStyle = '#bdc3c7';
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
                // Posibilidad de soltar carne
                if (Math.random() > 0.5 && (!isMultiplayerActive || isHost)) {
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

        let terrainCurrent = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);

        // Si el jugador se acerca mucho, huye volando
        if (distToPlayer < 120 && this.state !== 'FLY') {
            this.state = 'FLY';
            let dx = this.x - player.x;
            let dy = this.y - player.y;
            let len = Math.hypot(dx, dy);
            if (len === 0) { dx = 1; dy = 0; len = 1; }
            
            // Destino lejano para escapar
            this.targetX = this.x + (dx / len) * 400;
            this.targetY = this.y + (dy / len) * 400;
            this.facingRight = (this.targetX > this.x);
        }

        // Lógica por Estados
        if (this.state === 'FLY') {
            this.moveTimer += 0.2;
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);

            if (dist > this.flySpeed) {
                this.x += (dx / dist) * this.flySpeed;
                this.y += (dy / dist) * this.flySpeed;
                
                // Parábola de altura (Z)
                if (dist > 100 && this.z < 80) {
                    this.z += 3; // Ascender
                } else if (dist <= 100) {
                    this.z = Math.max(0, this.z - 3); // Descender
                }
            } else {
                this.state = 'IDLE';
                this.z = 0;
                this.stateTimer = 100 + Math.random() * 200;
            }
        } else if (this.state === 'WALK') {
            this.moveTimer += 0.1;
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);

            if (dist > this.speed) {
                let moveX = (dx / dist) * this.speed;
                let moveY = (dy / dist) * this.speed;
                
                // Evitar el agua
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
        } else {
            // IDLE
            this.stateTimer--;
            if (this.stateTimer <= 0) {
                let randAction = Math.random();
                if (randAction < 0.5) {
                    // Caminar cerca
                    this.state = 'WALK';
                    this.targetX = this.x + (Math.random() - 0.5) * 150;
                    this.targetY = this.y + (Math.random() - 0.5) * 150;
                    this.facingRight = (this.targetX > this.x);
                } else if (randAction < 0.7) {
                    // Volar a otro punto
                    this.state = 'FLY';
                    this.targetX = this.x + (Math.random() - 0.5) * 500;
                    this.targetY = this.y + (Math.random() - 0.5) * 500;
                    this.facingRight = (this.targetX > this.x);
                } else {
                    // Quedarse quieto otro rato
                    this.stateTimer = 50 + Math.random() * 100;
                }
            }
        }

        // Posicionar el modelo 3D
        this.mesh.position.set(this.x, terrainCurrent.elevation + this.z, this.y);
        
        // Orientar el modelo 3D
        let targetRot = this.facingRight ? Math.PI / 2 : -Math.PI / 2;
        this.mesh.rotation.y += (targetRot - this.mesh.rotation.y) * 0.1;
    }
}