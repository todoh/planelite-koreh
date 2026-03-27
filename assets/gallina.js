// planelite lite/assets/gallina.js

if (!window.Assets) window.Assets = {};

if (!Assets.gallina) {
    Assets.gallina = new Image();
    const gallinaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <line x1="45" y1="70" x2="40" y2="85" stroke="#f39c12" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="55" y1="70" x2="60" y2="85" stroke="#f39c12" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 25 65 L 10 45 L 30 50 Z" fill="#ecf0f1"/>
        <ellipse cx="50" cy="55" rx="25" ry="18" fill="#ffffff" transform="rotate(-10 50 55)"/>
        <path d="M 40 50 Q 60 35 70 55 Q 50 75 30 60 Z" fill="#ecf0f1"/>
        <circle cx="75" cy="35" r="12" fill="#ffffff"/>
        <polygon points="85,35 95,38 84,40" fill="#f39c12"/>
        <circle cx="78" cy="32" r="2" fill="#2c3e50"/>
        <path d="M 68 25 Q 75 15 82 25 Z" fill="#e74c3c"/>
        <path d="M 75 45 Q 80 52 75 55 Z" fill="#e74c3c"/>
        <path d="M 60 42 Q 70 48 65 55" stroke="#bdc3c7" stroke-width="2" fill="none" opacity="0.5"/>
    </svg>`;
    Assets.gallina.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(gallinaSvg);
}

if (!Assets.eggItem) {
    Assets.eggItem = new Image();
    const eggSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
        <ellipse cx="20" cy="34" rx="10" ry="4" fill="rgba(0,0,0,0.3)"/>
        <ellipse cx="20" cy="22" rx="10" ry="14" fill="#fffaf0"/>
        <path d="M 12 20 Q 20 10 28 20 Q 20 30 12 20 Z" fill="rgba(0,0,0,0.05)"/>
    </svg>`;
    Assets.eggItem.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(eggSvg);
}

if (!Assets.heart) {
    Assets.heart = new Image();
    const heartSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
        <path d="M 20 35 L 8 20 Q 0 10 10 5 Q 20 0 20 10 Q 20 0 30 5 Q 40 10 32 20 Z" fill="#e74c3c"/>
    </svg>`;
    Assets.heart.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(heartSvg);
}

class Gallina {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.z = 0;
        this.size = size || 18;
        this.type = 'enemy'; 
        this.isPrey = true; // Etiqueta para ecosistema
        this.solid = false;
        this.collectable = false;
        
        this.maxHealth = 1;
        this.health = 1;
        this.active = true;
        this.dying = false;
        this.deathTimer = 1.0;
        
        this.speed = 0.6;
        this.fleeSpeed = 2.5;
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

        // Temporizador para poner huevos
        this.eggTimer = 900 + Math.random() * 1800; 

        // Modelo 3D Básico
        this.mesh = new THREE.Group();
        const matBody = new THREE.MeshLambertMaterial({ color: 0xffffff });
        const matCrest = new THREE.MeshLambertMaterial({ color: 0xe74c3c });
        
        const bodyGeo = new THREE.SphereGeometry(3.5, 8, 8);
        const body = new THREE.Mesh(bodyGeo, matBody);
        body.position.y = 3.5;
        body.castShadow = true;
        this.mesh.add(body);

        const crestGeo = new THREE.BoxGeometry(1.5, 2, 2.5);
        const crest = new THREE.Mesh(crestGeo, matCrest);
        crest.position.set(2, 6, 0);
        this.mesh.add(crest);

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') scene.add(this.mesh);
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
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

        if (typeof Assets !== 'undefined' && Assets.gallina && Assets.gallina.complete) {
            const renderSize = this.size * 2;
            
            if (this.state === 'IDLE') {
                let peck = Math.sin(Date.now() * 0.008) > 0.7 ? Math.PI / 4 : 0;
                ctx.rotate(peck);
                ctx.drawImage(Assets.gallina, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            } else if (this.state === 'WALK' || this.state === 'FLEE') {
                let wobble = Math.sin(this.moveTimer * 2.5) * 0.15;
                ctx.rotate(wobble);
                ctx.drawImage(Assets.gallina, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            } else if (this.state === 'COURTSHIP') {
                ctx.drawImage(Assets.gallina, -renderSize / 2, -renderSize / 1.2, renderSize, renderSize);
            }
        } else {
            ctx.fillStyle = '#ffffff';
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

        if (this.state !== 'COURTSHIP') {
            this.eggTimer--;
            if (this.eggTimer <= 0) {
                this.eggTimer = 900 + Math.random() * 1800;
                if (typeof isMultiplayerActive === 'undefined' || !isMultiplayerActive || (typeof isHost !== 'undefined' && isHost)) {
                    if (typeof spawnEntityNetworked === 'function') {
                        spawnEntityNetworked('Egg', this.x, this.y, {size: 10});
                    } else {
                        worldEntities.push(new Egg(this.x, this.y, 10));
                    }
                }
            }
        }

        if (this.matingCooldown > 0) this.matingCooldown--;
        
        if (this.state === 'COURTSHIP') {
            if (!this.mateTarget || !this.mateTarget.active || this.mateTarget.state !== 'COURTSHIP') {
                this.state = 'IDLE'; 
                this.z = 0;
            } else {
                this.facingRight = this.mateTarget.x > this.x;
                this.z = Math.abs(Math.sin(this.courtshipTimer * 0.3)) * 8; 
                this.courtshipTimer--;

                if (this.courtshipTimer <= 0) {
                    this.state = 'IDLE';
                    this.z = 0;
                    this.matingCooldown = 3000 + Math.random() * 2000;
                    
                    this.mateTarget.state = 'IDLE';
                    this.mateTarget.z = 0;
                    this.mateTarget.matingCooldown = 3000 + Math.random() * 2000;

                    if (typeof isMultiplayerActive === 'undefined' || !isMultiplayerActive || (typeof isHost !== 'undefined' && isHost)) {
                        let midX = (this.x + this.mateTarget.x) / 2;
                        let midY = (this.y + this.mateTarget.y) / 2;
                        
                        if (typeof spawnEntityNetworked === 'function') {
                            spawnEntityNetworked('Pollo', midX, midY + 10, {size: 10});
                        } else {
                            worldEntities.push(new Pollo(midX, midY + 10, 10));
                        }
                        
                        for(let i=0; i<4; i++) {
                            worldEntities.push(new HeartParticle(midX + (Math.random()-0.5)*20, midY - 20));
                        }
                    }
                }
            }
        } else if (this.matingCooldown <= 0 && Math.random() < 0.05) {
            for (let i = 0; i < worldEntities.length; i++) {
                let ent = worldEntities[i];
                if (ent.active && ent.constructor.name === 'Gallo' && ent.matingCooldown <= 0 && ent.state !== 'COURTSHIP') {
                    let dist = Math.hypot(this.x - ent.x, this.y - ent.y);
                    if (dist < 60) {
                        this.state = 'COURTSHIP';
                        this.mateTarget = ent;
                        this.courtshipTimer = 150; 
                        
                        ent.state = 'COURTSHIP';
                        ent.mateTarget = this;
                        ent.courtshipTimer = 150;
                        break;
                    }
                }
            }
        }

        let terrainCurrent = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        
        // ECOSISTEMA: Buscar depredador
        let nearestPredator = null;
        let minPredDist = 250;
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
        
        if (nearestPredator && minPredDist < 250) fleeTarget = nearestPredator;
        else if (distToPlayer < 150 && this.state !== 'COURTSHIP') fleeTarget = player;

        if (fleeTarget) {
            this.state = 'FLEE';
            let dx = this.x - fleeTarget.x;
            let dy = this.y - fleeTarget.y;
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

class Egg {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5;
        this.type = 'egg';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;

        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.eggItemMat) {
                const tex = new THREE.TextureLoader().load(Assets.eggItem.src);
                window.Assets3D.eggItemMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.eggItemMat);
            this.sprite3D.scale.set(this.size, this.size, 1);
            this.sprite3D.position.set(this.x, this.size / 2, this.y);
            scene.add(this.sprite3D);
        }

        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist < (player.size/2 + this.size)) {
            this.active = false;
            if (player.inventory[this.type] !== undefined) player.inventory[this.type]++;
            else player.inventory[this.type] = 1;
            
            if (typeof updateUI === 'function') updateUI();
            if (typeof showLootNotification === 'function') showLootNotification(this.type, 1);
        }
    }

    draw(ctx) {
        if (!this.active || !Assets.eggItem) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.eggItem, -this.size / 2, -this.size * 0.85, this.size, this.size);
        ctx.restore();
    }
}

class HeartParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.z = 0;
        this.life = 1.0; 
        this.active = true;
        this.size = 12 + Math.random() * 8;
        this.speedY = 0.5 + Math.random() * 1;
        this.speedX = (Math.random() - 0.5) * 1;
    }

    update() {
        if (!this.active) return;
        this.y -= this.speedY;
        this.x += this.speedX;
        this.life -= 0.02;

        if (this.life <= 0) {
            this.active = false;
        }

        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.heartMat) {
                const tex = new THREE.TextureLoader().load(Assets.heart.src);
                window.Assets3D.heartMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.heartMat);
            this.sprite3D.scale.set(this.size, this.size, 1);
            scene.add(this.sprite3D);
        }

        if (this.sprite3D) {
            let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
            this.sprite3D.position.set(this.x, terr.elevation + 20 + (1 - this.life) * 30, this.y);
            this.sprite3D.material.opacity = this.life;
        }
    }

    draw(ctx) {
        if (!this.active || !Assets.heart) return;
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.heart, -this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}