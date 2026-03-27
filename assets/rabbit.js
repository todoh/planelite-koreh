// planelite lite/assets/rabbit.js

if (!Assets.rabbit) {
    Assets.rabbit = new Image();
    const rabbitSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="fur" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#e6c29a" />
                <stop offset="100%" stop-color="#b08d6a" />
            </linearGradient>
            <linearGradient id="earPink" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffb6c1" />
                <stop offset="100%" stop-color="#ff9eb5" />
            </linearGradient>
        </defs>
        <ellipse cx="50" cy="90" rx="35" ry="8" fill="rgba(0,0,0,0.25)"/>
        
        <path d="M 55 45 Q 65 15 75 25 Q 70 45 60 55 Z" fill="#9c7a59"/>
        
        <path d="M 30 85 Q 10 85 15 60 Q 20 40 45 40 Q 60 40 70 50 Q 85 60 85 80 Q 85 90 70 85 Q 50 95 30 85 Z" fill="url(#fur)"/>
        
        <path d="M 30 85 Q 50 95 70 85 Q 85 90 85 80 Q 85 70 70 65 Q 50 85 30 85 Z" fill="rgba(0,0,0,0.1)"/>
        
        <path d="M 30 85 Q 10 85 15 60 Q 30 70 45 80 Q 35 85 30 85 Z" fill="#fcfcfc"/>
        <path d="M 25 80 Q 15 70 18 62 Q 25 68 35 75 Z" fill="#eeeeee"/>
        
        <path d="M 60 70 Q 50 85 65 90 Q 75 90 80 85 Q 80 70 60 70 Z" fill="#c4a47d"/>
        <path d="M 65 90 Q 75 95 85 90 Q 80 85 75 88 Z" fill="#ffffff"/>
        <line x1="70" y1="91" x2="72" y2="88" stroke="#a08060" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="77" y1="91" x2="79" y2="88" stroke="#a08060" stroke-width="1.5" stroke-linecap="round"/>
        
        <path d="M 35 75 Q 30 90 40 92 Q 45 92 45 85 Q 45 75 35 75 Z" fill="#c4a47d"/>
        <path d="M 37 92 Q 42 94 45 90" stroke="#ffffff" stroke-width="2" fill="none"/>
        <line x1="38" y1="92" x2="39" y2="89" stroke="#a08060" stroke-width="1" stroke-linecap="round"/>
        <line x1="42" y1="92" x2="43" y2="89" stroke="#a08060" stroke-width="1" stroke-linecap="round"/>
        
        <circle cx="85" cy="70" r="10" fill="#ffffff"/>
        <path d="M 85 60 Q 95 65 90 75 Q 80 80 78 70 Z" fill="#f0f0f0"/>
        <path d="M 82 62 Q 88 68 85 76" stroke="#e0e0e0" stroke-width="1.5" fill="none"/>
        
        <path d="M 30 65 Q 15 65 15 45 Q 15 30 35 35 Q 50 35 55 50 Q 55 65 30 65 Z" fill="url(#fur)"/>
        
        <path d="M 25 62 Q 15 62 15 50 Q 25 55 35 55 Q 30 62 25 62 Z" fill="#ffffff"/>
        
        <path d="M 40 40 Q 40 5 55 10 Q 60 30 50 45 Z" fill="url(#fur)"/>
        <path d="M 43 35 Q 45 15 52 18 Q 55 30 48 40 Z" fill="url(#earPink)"/>
        
        <ellipse cx="32" cy="45" rx="4" ry="5.5" fill="#1a1a1a"/>
        <circle cx="31" cy="43" r="1.5" fill="#ffffff"/>
        <circle cx="33" cy="47" r="0.8" fill="#ffffff"/>
        
        <circle cx="15" cy="50" r="2.5" fill="#ffb6c1"/>
        <path d="M 14 51 Q 16 53 18 52" stroke="#e09aa5" stroke-width="1" fill="none"/>
        
        <path d="M 15 55 L -2 52 M 15 57 L -5 58 M 16 59 L 0 64" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        <path d="M 15 54 L 5 48" stroke="#ffffff" stroke-width="1" stroke-linecap="round" fill="none"/>
    </svg>`;
    Assets.rabbit.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(rabbitSvg);
}

class Rabbit {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.8; 
        this.type = 'enemy'; 
        this.isPrey = true; // Etiqueta para ecosistema
        this.solid = true;
        this.collectable = false;
        
        this.maxHealth = 1; 
        this.health = 1;
        this.active = true;
        this.dying = false;
        this.knockbackX = 0;
        this.knockbackY = 0;
        
        this.speed = 1.2;
        this.fleeSpeed = 4.5;
        this.targetX = x;
        this.targetY = y;
        this.idleTimer = Math.random() * 100;
        this.moveTimer = 0;

        this.mesh = new THREE.Group();
        this.modelGroup = new THREE.Group();
        
        const whiteM = new THREE.MeshLambertMaterial({ color: 0xf5f5f5 });

        const body = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 16), whiteM);
        body.position.set(0, 6, 0);
        body.scale.set(1, 0.8, 1.2);
        body.castShadow = true;
        this.modelGroup.add(body);

        const head = new THREE.Mesh(new THREE.SphereGeometry(4, 16, 16), whiteM);
        head.position.set(0, 10, 5);
        head.castShadow = true;
        this.modelGroup.add(head);

        this.earL = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 6, 8), whiteM);
        this.earL.position.set(-2, 14, 4);
        this.earL.rotation.z = Math.PI / 12;
        this.earL.rotation.x = -Math.PI / 12;
        this.modelGroup.add(this.earL);
        
        this.earR = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 6, 8), whiteM);
        this.earR.position.set(2, 14, 4);
        this.earR.rotation.z = -Math.PI / 12;
        this.earR.rotation.x = -Math.PI / 12;
        this.modelGroup.add(this.earR);

        const tail = new THREE.Mesh(new THREE.SphereGeometry(2, 8, 8), whiteM);
        tail.position.set(0, 6, -6);
        this.modelGroup.add(tail);

        this.legFL = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 4, 8), whiteM);
        this.legFL.position.set(-3, 2, 4);
        this.modelGroup.add(this.legFL);

        this.legFR = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 4, 8), whiteM);
        this.legFR.position.set(3, 2, 4);
        this.modelGroup.add(this.legFR);

        this.legBL = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 12), whiteM);
        this.legBL.position.set(-3, 3, -3);
        this.legBL.scale.set(1, 1.5, 1);
        this.modelGroup.add(this.legBL);

        this.legBR = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 12), whiteM);
        this.legBR.position.set(3, 3, -3);
        this.legBR.scale.set(1, 1.5, 1);
        this.modelGroup.add(this.legBR);

        this.mesh.add(this.modelGroup);

        this.cloudGroup = new THREE.Group();
        this.cloudMat = new THREE.MeshLambertMaterial({ color: 0xdddddd, transparent: true, opacity: 1 });
        const puffGeo = new THREE.SphereGeometry(5, 8, 8);
        for(let i=0; i<3; i++) {
            let puff = new THREE.Mesh(puffGeo, this.cloudMat);
            puff.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8 + 5, (Math.random() - 0.5) * 8);
            this.cloudGroup.add(puff);
        }
        this.cloudGroup.visible = false;
        this.mesh.add(this.cloudGroup);

        this.mesh.position.set(x, 0, y);
        scene.add(this.mesh);
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);
        
        let facingRight = (this.targetX > this.x);
        if (facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.rabbit && Assets.rabbit.complete) {
            let bounce = Math.abs(Math.sin(this.moveTimer)) * 6;
            ctx.drawImage(Assets.rabbit, -this.size / 2, -this.size * 0.85 - bounce, this.size, this.size);
        } else {
            ctx.fillStyle = '#f5f5f5';
            ctx.beginPath();
            ctx.ellipse(0, -10, this.size/2, 10, 0, 0, Math.PI*2);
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
            this.cloudGroup.scale.addScalar(0.06);
            this.cloudGroup.position.y += 0.5;
            this.cloudMat.opacity -= 0.05;
            if (this.cloudMat.opacity <= 0) {
                this.active = false;
                if (!isMultiplayerActive || isHost) {
                    if (typeof spawnEntityNetworked === 'function') {
                        spawnEntityNetworked('Meat', this.x, this.y, {size: 15});
                    } else {
                        worldEntities.push(new Meat(this.x, this.y, 15));
                    }
                }
            }
            return; 
        }

        if (this.health <= 0) {
            this.dying = true;
            this.modelGroup.visible = false; 
            this.cloudGroup.visible = true;  
            return;
        }

        if (Math.abs(this.knockbackX) > 0.1 || Math.abs(this.knockbackY) > 0.1) {
            let nextKx = this.x + this.knockbackX;
            let nextKy = this.y + this.knockbackY;
            let terrKx = typeof getTerrainData === 'function' ? getTerrainData(nextKx, this.y) : { elevation: 0 };
            let terrKy = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextKy) : { elevation: 0 };

            if (!checkCollision(nextKx - this.size/2, this.y - this.size/2, this.size) && terrKx.elevation >= 0) this.x = nextKx;
            if (!checkCollision(this.x - this.size/2, nextKy - this.size/2, this.size) && terrKy.elevation >= 0) this.y = nextKy;
            
            this.knockbackX *= 0.8;
            this.knockbackY *= 0.8;
        }

        let terrainCurrent = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        let isMoving = false;
        
        // ECOSISTEMA: Radar de depredadores
        let nearestPredator = null;
        let minPredDist = 350;
        for (let i = 0; i < worldEntities.length; i++) {
            let ent = worldEntities[i];
            if (ent.active && ent.isPredator && !ent.dying) {
                let d = Math.hypot(ent.x - this.x, ent.y - this.y);
                if (d < minPredDist) {
                    minPredDist = d;
                    nearestPredator = ent;
                }
            }
        }

        const distToPlayer = typeof player !== 'undefined' ? Math.hypot(player.x - this.x, player.y - this.y) : 9999;
        
        let fleeTarget = null;
        if (nearestPredator && minPredDist < 350) fleeTarget = nearestPredator;
        else if (distToPlayer < 350) fleeTarget = player;

        if (fleeTarget) {
            let dx = this.x - fleeTarget.x;
            let dy = this.y - fleeTarget.y;
            let len = Math.hypot(dx, dy);
            
            if (len === 0) { dx = 1; dy = 0; len = 1; }
            
            this.targetX = this.x + (dx / len) * this.fleeSpeed;
            this.targetY = this.y + (dy / len) * this.fleeSpeed;
            
            let nextX = this.targetX;
            let nextY = this.targetY;
            
            let colX = checkCollision(nextX - this.size/2, this.y - this.size/2, this.size);
            let colY = checkCollision(this.x - this.size/2, nextY - this.size/2, this.size);
            let terrainX = typeof getTerrainData === 'function' ? getTerrainData(nextX, this.y) : { elevation: 0 };
            let terrainY = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextY) : { elevation: 0 };

            if (!colX && terrainX.elevation >= 0) { this.x = nextX; isMoving = true; }
            if (!colY && terrainY.elevation >= 0) { this.y = nextY; isMoving = true; }
            
            if (isMoving) {
                const targetRot = -Math.atan2(dy, dx) + Math.PI/2;
                let diff = targetRot - this.modelGroup.rotation.y;
                while (diff < -Math.PI) diff += Math.PI * 2;
                while (diff > Math.PI) diff -= Math.PI * 2;
                this.modelGroup.rotation.y += diff * 0.2;
            }

        } else {
            if (this.idleTimer > 0) {
                this.idleTimer--;
                if (this.idleTimer <= 0) {
                    this.targetX = this.x + (Math.random() - 0.5) * 300;
                    this.targetY = this.y + (Math.random() - 0.5) * 300;
                }
            } else {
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
                        isMoving = true;

                        const targetRot = -Math.atan2(moveY, moveX) + Math.PI/2;
                        let diff = targetRot - this.modelGroup.rotation.y;
                        while (diff < -Math.PI) diff += Math.PI * 2;
                        while (diff > Math.PI) diff -= Math.PI * 2;
                        this.modelGroup.rotation.y += diff * 0.1;
                    } else {
                        this.idleTimer = 40; 
                    }
                } else {
                    this.idleTimer = 100 + Math.random() * 150;
                }
            }
        }

        if (isMoving) {
            this.moveTimer += fleeTarget ? 0.6 : 0.3;
            this.modelGroup.position.y = Math.abs(Math.sin(this.moveTimer)) * 8; 
            this.earL.rotation.x = -Math.PI / 12 + Math.sin(this.moveTimer) * 0.3;
            this.earR.rotation.x = -Math.PI / 12 + Math.sin(this.moveTimer) * 0.3;
        } else {
            this.modelGroup.position.y += (0 - this.modelGroup.position.y) * 0.2;
            this.earL.rotation.x += (-Math.PI / 12 - this.earL.rotation.x) * 0.1;
            this.earR.rotation.x += (-Math.PI / 12 - this.earR.rotation.x) * 0.1;
        }

        this.mesh.position.set(this.x, terrainCurrent.elevation, this.y);
    }
}