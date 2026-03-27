// planelite lite/assets/deer.js

if (!Assets.deer) {
    Assets.deer = new Image();
    const deerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="deerFur" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#A16A46" />
                <stop offset="100%" stop-color="#5D4037" />
            </linearGradient>
            <linearGradient id="deerBelly" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#D7CCC8" />
                <stop offset="100%" stop-color="#BCAAA4" />
            </linearGradient>
        </defs>
        
        <ellipse cx="50" cy="90" rx="30" ry="6" fill="rgba(0,0,0,0.3)"/>
        
        <path d="M 35 60 L 30 85 L 35 85 L 40 60 Z" fill="#3E2723"/>
        <path d="M 65 60 L 60 85 L 65 85 L 70 60 Z" fill="#3E2723"/>
        
        <path d="M 25 50 Q 25 35 50 35 Q 75 35 75 50 Q 75 65 50 65 Q 25 65 25 50 Z" fill="url(#deerFur)"/>
        <path d="M 30 55 Q 50 70 70 55 Q 60 60 50 60 Q 40 60 30 55 Z" fill="url(#deerBelly)"/>
        
        <path d="M 65 50 Q 80 40 75 25 L 58 35 Z" fill="url(#deerFur)"/>
        <path d="M 65 50 Q 72 45 72 28 L 60 35 Z" fill="url(#deerBelly)" opacity="0.8"/>
        
        <ellipse cx="80" cy="25" rx="9" ry="6" fill="url(#deerFur)" transform="rotate(-15 80 25)"/>
        
        <ellipse cx="88" cy="23" rx="4.5" ry="3.5" fill="#212121" transform="rotate(-15 88 23)"/>
        <circle cx="90" cy="22" r="1.5" fill="#000"/>
        <circle cx="90.5" cy="21.5" r="0.5" fill="#fff"/>
        
        <circle cx="80" cy="24" r="1.8" fill="#000"/>
        <circle cx="80.5" cy="23.5" r="0.5" fill="#fff"/>
        
        <ellipse cx="72" cy="20" rx="6" ry="2.5" fill="url(#deerFur)" transform="rotate(-35 72 20)"/>
        <ellipse cx="72" cy="20" rx="4" ry="1.5" fill="#D7CCC8" transform="rotate(-35 72 20)"/>
        <ellipse cx="75" cy="18" rx="5" ry="2" fill="url(#deerFur)" transform="rotate(-15 75 18)"/>
        
        <path d="M 76 20 Q 70 5 82 2 M 76 12 L 84 8 M 74 15 L 64 8 M 68 11 L 62 4" stroke="#3E2723" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M 76 20 Q 70 5 82 2 M 76 12 L 84 8 M 74 15 L 64 8 M 68 11 L 62 4" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        
        <path d="M 40 60 L 35 85 L 40 85 L 45 60 Z" fill="#5D4037"/>
        <path d="M 70 60 L 75 85 L 80 85 L 75 60 Z" fill="#5D4037"/>
        
        <path d="M 29 85 L 36 85 L 35 88 L 28 88 Z" fill="#111"/>
        <path d="M 59 85 L 66 85 L 65 88 L 58 88 Z" fill="#111"/>
        <path d="M 34 85 L 41 85 L 40 88 L 33 88 Z" fill="#111"/>
        <path d="M 74 85 L 81 85 L 80 88 L 73 88 Z" fill="#111"/>
        
        <path d="M 25 50 Q 15 45 20 40 Q 30 45 25 50 Z" fill="url(#deerFur)"/>
        <path d="M 23 48 Q 17 45 20 42 Q 28 46 23 48 Z" fill="#fff"/>
        
        <circle cx="38" cy="42" r="1.5" fill="#EFEBE9" opacity="0.8"/>
        <circle cx="45" cy="40" r="2" fill="#EFEBE9" opacity="0.8"/>
        <circle cx="55" cy="41" r="1.5" fill="#EFEBE9" opacity="0.8"/>
        <circle cx="62" cy="44" r="1" fill="#EFEBE9" opacity="0.8"/>
        <circle cx="41" cy="46" r="1" fill="#EFEBE9" opacity="0.6"/>
        <circle cx="50" cy="45" r="1.5" fill="#EFEBE9" opacity="0.6"/>
    </svg>`;
    Assets.deer.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(deerSvg);
}

class Deer {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'enemy'; 
        this.solid = true;
        this.collectable = false;
        
        this.maxHealth = 2; 
        this.health = 2;
        this.active = true;
        this.dying = false;
        this.knockbackX = 0;
        this.knockbackY = 0;
        
        this.speed = 1.8; 
        this.fleeSpeed = 6.0; 
        this.targetX = x;
        this.targetY = y;
        this.idleTimer = Math.random() * 100;
        this.moveTimer = 0;

        this.mesh = new THREE.Group();
        this.modelGroup = new THREE.Group();
        
        const brownM = new THREE.MeshLambertMaterial({ color: 0x8D6E63 });
        const lightM = new THREE.MeshLambertMaterial({ color: 0xD7CCC8 });
        const darkM = new THREE.MeshLambertMaterial({ color: 0x4E342E });

        const body = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 14, 8), brownM);
        body.rotation.x = Math.PI / 2;
        body.position.set(0, 12, 0);
        body.castShadow = true;
        this.modelGroup.add(body);

        const neck = new THREE.Mesh(new THREE.CylinderGeometry(2, 3, 8, 8), lightM);
        neck.rotation.x = -Math.PI / 4;
        neck.position.set(0, 16, 6);
        neck.castShadow = true;
        this.modelGroup.add(neck);

        const head = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 6), brownM);
        head.position.set(0, 19, 9);
        head.castShadow = true;
        this.modelGroup.add(head);

        const antlerL = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 6, 5), darkM);
        antlerL.position.set(-1.5, 22, 8);
        antlerL.rotation.z = Math.PI / 6;
        antlerL.rotation.x = -Math.PI / 8;
        this.modelGroup.add(antlerL);

        const antlerR = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 6, 5), darkM);
        antlerR.position.set(1.5, 22, 8);
        antlerR.rotation.z = -Math.PI / 6;
        antlerR.rotation.x = -Math.PI / 8;
        this.modelGroup.add(antlerR);

        this.legFL = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.8, 12, 6), darkM);
        this.legFL.position.set(-2.5, 6, 5);
        this.modelGroup.add(this.legFL);

        this.legFR = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.8, 12, 6), darkM);
        this.legFR.position.set(2.5, 6, 5);
        this.modelGroup.add(this.legFR);

        this.legBL = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.8, 12, 6), darkM);
        this.legBL.position.set(-2.5, 6, -5);
        this.modelGroup.add(this.legBL);

        this.legBR = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.8, 12, 6), darkM);
        this.legBR.position.set(2.5, 6, -5);
        this.modelGroup.add(this.legBR);

        const tail = new THREE.Mesh(new THREE.ConeGeometry(1.5, 4, 5), lightM);
        tail.position.set(0, 13, -7);
        tail.rotation.x = -Math.PI / 4;
        this.modelGroup.add(tail);

        this.mesh.add(this.modelGroup);

        this.cloudGroup = new THREE.Group();
        this.cloudMat = new THREE.MeshLambertMaterial({ color: 0xdddddd, transparent: true, opacity: 1 });
        const puffGeo = new THREE.SphereGeometry(6, 8, 8);
        for(let i=0; i<4; i++) {
            let puff = new THREE.Mesh(puffGeo, this.cloudMat);
            puff.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10 + 10, (Math.random() - 0.5) * 10);
            this.cloudGroup.add(puff);
        }
        this.cloudGroup.visible = false;
        this.mesh.add(this.cloudGroup);

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') {
            scene.add(this.mesh);
        }
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        let facingRight = (this.targetX > this.x);
        if (!facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.deer && Assets.deer.complete) {
            let bounce = Math.abs(Math.sin(this.moveTimer)) * 4;
            const renderSize = this.size * 2.2; 
            ctx.drawImage(Assets.deer, -renderSize / 2, -renderSize / 1.2 - bounce, renderSize, renderSize);
        } else {
            ctx.fillStyle = '#8D6E63';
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
            this.cloudGroup.scale.addScalar(0.06);
            this.cloudGroup.position.y += 0.5;
            this.cloudMat.opacity -= 0.05;
            if (this.cloudMat.opacity <= 0) {
                this.active = false;
                if (!isMultiplayerActive || isHost) {
                    if (typeof spawnEntityNetworked === 'function') {
                        spawnEntityNetworked('Meat', this.x - 5, this.y, {size: 15});
                        spawnEntityNetworked('Meat', this.x + 5, this.y, {size: 15});
                    } else {
                        worldEntities.push(new Meat(this.x - 5, this.y, 15));
                        worldEntities.push(new Meat(this.x + 5, this.y, 15));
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
        
        const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);

        if (distToPlayer < 450) {
            let dx = this.x - player.x;
            let dy = this.y - player.y;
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
                this.modelGroup.rotation.y += diff * 0.15;
            }

        } else {
            if (this.idleTimer > 0) {
                this.idleTimer--;
                if (this.idleTimer <= 0) {
                    this.targetX = this.x + (Math.random() - 0.5) * 400;
                    this.targetY = this.y + (Math.random() - 0.5) * 400;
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
                    this.idleTimer = 100 + Math.random() * 200;
                }
            }
        }

        if (isMoving) {
            this.moveTimer += (distToPlayer < 450) ? 0.4 : 0.2;
            this.legFL.rotation.x = Math.sin(this.moveTimer) * 0.6;
            this.legBR.rotation.x = Math.sin(this.moveTimer) * 0.6;
            this.legFR.rotation.x = -Math.sin(this.moveTimer) * 0.6;
            this.legBL.rotation.x = -Math.sin(this.moveTimer) * 0.6;

            if (distToPlayer < 450) {
                this.modelGroup.position.y = Math.abs(Math.sin(this.moveTimer * 2)) * 3;
            } else {
                this.modelGroup.position.y = 0;
            }
        } else {
            this.modelGroup.position.y += (0 - this.modelGroup.position.y) * 0.2;
            this.legFL.rotation.x += (0 - this.legFL.rotation.x) * 0.2;
            this.legFR.rotation.x += (0 - this.legFR.rotation.x) * 0.2;
            this.legBL.rotation.x += (0 - this.legBL.rotation.x) * 0.2;
            this.legBR.rotation.x += (0 - this.legBR.rotation.x) * 0.2;
        }

        this.mesh.position.set(this.x, terrainCurrent.elevation, this.y);
    }
}