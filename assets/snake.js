// planelite lite/assets/snake.js

class SnakeBase {
    constructor(x, y, size, type) {
        this.x = x;
        this.y = y;
        this.size = size || 15;
        this.type = 'enemy';
        this.snakeType = type; 
        this.isPredator = true; // Etiqueta de ecosistema
        this.solid = true;
        this.collectable = false;

        this.maxHealth = 2;
        this.health = 2;
        this.active = true;
        this.dying = false;
        this.knockbackX = 0;
        this.knockbackY = 0;

        this.speed = type === 'rattle' ? 2.5 : 1.5;
        this.aggro = type === 'rattle'; 
        
        this.targetX = x;
        this.targetY = y;
        this.idleTimer = Math.random() * 100;
        this.moveTimer = 0;
        this.currentAngle = 0;
        this.attackCooldown = 0;
        
        this.numSegments = 14; 
        this.points = [];

        this.mesh = new THREE.Group();
        this.modelGroup = new THREE.Group();

        const colBase = type === 'rattle' ? 0xc29b0c : 0x795548;
        const colPattern = type === 'rattle' ? 0x5c4033 : 0x4e342e;
        const matBase = new THREE.MeshLambertMaterial({color: colBase});
        const matPattern = new THREE.MeshLambertMaterial({color: colPattern});

        this.bodyMeshes = [];
        
        for(let i = 0; i < this.numSegments; i++) {
            let thickness = Math.sin((i / (this.numSegments - 1)) * Math.PI); 
            if (i === 0) thickness = 0.8; 
            
            let s = (this.size * 0.25) + (thickness * this.size * 0.2);
            
            let geo = new THREE.SphereGeometry(s, 12, 12);
            let bMesh = new THREE.Mesh(geo, i % 2 === 0 ? matBase : matPattern);
            
            if (i === 0) {
                bMesh.scale.set(1.2, 0.7, 1.0);
            } else {
                bMesh.scale.set(1, 0.8, 1); 
            }

            bMesh.castShadow = true;
            this.modelGroup.add(bMesh);
            this.bodyMeshes.push(bMesh);
        }

        if (type === 'rattle') {
            const rattleMat = new THREE.MeshLambertMaterial({color: 0xd35400});
            this.rattleMesh = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.5, 4), rattleMat);
            this.rattleMesh.castShadow = true;
            this.modelGroup.add(this.rattleMesh);
        }

        this.mesh.add(this.modelGroup);

        this.cloudGroup = new THREE.Group();
        this.cloudMat = new THREE.MeshLambertMaterial({ color: 0xdddddd, transparent: true, opacity: 1 });
        const puffGeo = new THREE.SphereGeometry(4, 8, 8);
        for(let i=0; i<3; i++) {
            let puff = new THREE.Mesh(puffGeo, this.cloudMat);
            puff.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8 + 5, (Math.random() - 0.5) * 8);
            this.cloudGroup.add(puff);
        }
        this.cloudGroup.visible = false;
        this.mesh.add(this.cloudGroup);

        for(let i=0; i<this.numSegments; i++) this.points.push({x:0, y:0});

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') scene.add(this.mesh);
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);

        if (this.dying) {
            ctx.globalAlpha = this.cloudMat.opacity;
        }

        const colBase = this.snakeType === 'rattle' ? '#c29b0c' : '#795548';
        const colPattern = this.snakeType === 'rattle' ? '#5c4033' : '#4e342e';

        ctx.beginPath();
        for(let i = 0; i < this.numSegments; i++) {
            if(i === 0) ctx.moveTo(this.points[i].x, this.points[i].y + 3);
            else ctx.lineTo(this.points[i].x, this.points[i].y + 3);
        }
        ctx.lineWidth = this.size * 0.9;
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        for(let i = 0; i < this.numSegments; i++) {
            if(i === 0) ctx.moveTo(this.points[i].x, this.points[i].y);
            else ctx.lineTo(this.points[i].x, this.points[i].y);
        }
        ctx.lineWidth = this.size * 0.85;
        ctx.strokeStyle = '#111';
        ctx.stroke();

        ctx.lineWidth = this.size * 0.65;
        ctx.strokeStyle = colBase;
        ctx.stroke();

        ctx.lineWidth = this.size * 0.35;
        ctx.strokeStyle = colPattern;
        if (this.snakeType === 'rattle') {
            ctx.setLineDash([this.size * 0.6, this.size * 0.5]);
        } else {
            ctx.setLineDash([this.size * 0.15, this.size * 0.4]);
        }
        ctx.stroke();
        ctx.setLineDash([]); 

        if (this.snakeType === 'rattle') {
            let tailP = this.points[this.numSegments - 1];
            ctx.save();
            ctx.translate(tailP.x, tailP.y);
            ctx.rotate(this.currentAngle + Math.sin(Date.now() * 0.05) * 0.5); 
            
            ctx.fillStyle = '#d35400';
            ctx.strokeStyle = '#111';
            ctx.lineWidth = 1.5;
            
            for(let j=0; j<3; j++) {
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(-this.size*0.4 - (j*3), -this.size*0.25, 4, this.size*0.5, 2);
                else ctx.fillRect(-this.size*0.4 - (j*3), -this.size*0.25, 4, this.size*0.5);
                ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        }

        let headP = this.points[0];
        ctx.save();
        ctx.translate(headP.x, headP.y);
        ctx.rotate(this.currentAngle);

        let tongueFlicker = Math.sin(Date.now() * 0.01);
        if (tongueFlicker > 0.6) {
            ctx.strokeStyle = '#e74c3c';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(this.size * 0.4, 0);
            ctx.lineTo(this.size * 0.8, 0);
            ctx.lineTo(this.size * 1.0, -3); 
            ctx.moveTo(this.size * 0.8, 0);
            ctx.lineTo(this.size * 1.0, 3);  
            ctx.stroke();
        }

        ctx.fillStyle = colBase;
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.size * 0.6, 0);          
        ctx.lineTo(this.size * 0.1, this.size * 0.45); 
        ctx.lineTo(-this.size * 0.3, this.size * 0.25); 
        ctx.lineTo(-this.size * 0.3, -this.size * 0.25); 
        ctx.lineTo(this.size * 0.1, -this.size * 0.45); 
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.ellipse(this.size * 0.2, -this.size * 0.25, 2.5, 1.5, Math.PI/6, 0, Math.PI*2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(this.size * 0.2, this.size * 0.25, 2.5, 1.5, -Math.PI/6, 0, Math.PI*2);
        ctx.fill();

        ctx.fillStyle = this.snakeType === 'rattle' ? '#f1c40f' : '#e67e22';
        ctx.beginPath(); ctx.arc(this.size * 0.2 + 0.5, -this.size * 0.25, 0.8, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(this.size * 0.2 + 0.5, this.size * 0.25, 0.8, 0, Math.PI*2); ctx.fill();

        ctx.restore();

        if (this.health < this.maxHealth && this.health > 0 && !this.dying) {
            let hpWidth = 25;
            let hpHeight = 4;
            let currentHpWidth = (this.health / this.maxHealth) * hpWidth;
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(-hpWidth/2, -this.size - 10, hpWidth, hpHeight);
            ctx.fillStyle = '#2ecc71';
            ctx.fillRect(-hpWidth/2, -this.size - 10, currentHpWidth, hpHeight);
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

        if (this.attackCooldown > 0) this.attackCooldown--;

        if (this.health < this.maxHealth) this.aggro = true;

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
        
        const distToPlayer = typeof player !== 'undefined' ? Math.hypot(player.x - this.x, player.y - this.y) : 9999;

        // Radar del ecosistema
        let nearestPrey = null;
        let minPreyDist = 400;
        for (let i = 0; i < worldEntities.length; i++) {
            let ent = worldEntities[i];
            if (ent.active && ent.isPrey && !ent.dying) {
                let d = Math.hypot(ent.x - this.x, ent.y - this.y);
                if (d < minPreyDist) {
                    minPreyDist = d;
                    nearestPrey = ent;
                }
            }
        }

        let huntTarget = null;
        if (nearestPrey) {
            huntTarget = nearestPrey;
        } else if (this.aggro && distToPlayer < 400) {
            huntTarget = player;
        } else if (!this.aggro && distToPlayer < 300) {
            // Huye del jugador si no es agresiva
            let dx = this.x - player.x;
            let dy = this.y - player.y;
            let len = Math.hypot(dx, dy);
            if (len === 0) { dx = 1; dy = 0; len = 1; }
            
            this.targetX = this.x + (dx / len) * this.speed * 1.5;
            this.targetY = this.y + (dy / len) * this.speed * 1.5;

            let nextX = this.x + (dx / len) * this.speed;
            let nextY = this.y + (dy / len) * this.speed;
            
            let colX = checkCollision(nextX - this.size/2, this.y - this.size/2, this.size);
            let colY = checkCollision(this.x - this.size/2, nextY - this.size/2, this.size);
            let terrainX = typeof getTerrainData === 'function' ? getTerrainData(nextX, this.y) : { elevation: 0 };
            let terrainY = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextY) : { elevation: 0 };

            if (!colX && terrainX.elevation >= 0) { this.x = nextX; isMoving = true; }
            if (!colY && terrainY.elevation >= 0) { this.y = nextY; isMoving = true; }
        }

        if (huntTarget) {
            let dx = huntTarget.x - this.x;
            let dy = huntTarget.y - this.y;
            let dist = Math.hypot(dx, dy);
            
            if (dist > 0) {
                let edx = dx / dist;
                let edy = dy / dist;
                this.targetX = huntTarget.x;
                this.targetY = huntTarget.y;

                let targetSize = huntTarget.size || 40;
                let minDist = (targetSize / 2) + (this.size / 2);
                
                if (dist > minDist) {
                    let nextX = this.x + edx * this.speed;
                    let nextY = this.y + edy * this.speed;
                    
                    let colX = checkCollision(nextX - this.size/2, this.y - this.size/2, this.size);
                    let colY = checkCollision(this.x - this.size/2, nextY - this.size/2, this.size);
                    let terrainX = typeof getTerrainData === 'function' ? getTerrainData(nextX, this.y) : { elevation: 0 };
                    let terrainY = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextY) : { elevation: 0 };

                    if (!colX && terrainX.elevation >= 0) { this.x = nextX; isMoving = true; }
                    if (!colY && terrainY.elevation >= 0) { this.y = nextY; isMoving = true; }
                }
                
                if (dist <= minDist + 5 && this.attackCooldown <= 0) {
                    if (huntTarget === player && player.invulnerableTimer === 0) {
                        player.health -= (this.snakeType === 'rattle' ? 25 : 15);
                        player.invulnerableTimer = 60;
                        if (typeof updateUI === 'function') updateUI();
                    } else if (huntTarget.isPrey) {
                        huntTarget.health -= 2;
                    }
                    this.attackCooldown = 40;
                }
            }
        } else if (!huntTarget && (!this.aggro || distToPlayer >= 400)) {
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
                    } else {
                        this.idleTimer = 40; 
                    }
                } else {
                    this.idleTimer = 100 + Math.random() * 150;
                }
            }
        }

        let dx2 = this.targetX - this.x;
        let dy2 = this.targetY - this.y;
        if (dx2 !== 0 || dy2 !== 0) {
            let targetAngle = Math.atan2(dy2, dx2);
            let diff = targetAngle - this.currentAngle;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            this.currentAngle += diff * 0.12; 
        }

        if (isMoving) {
            this.moveTimer += (this.aggro && distToPlayer < 400) ? 0.35 : 0.2;
        }

        for(let i = 0; i < this.numSegments; i++) {
            let distBehind = i * (this.size * 0.35); 
            
            let dampen = 1;
            if(i === 0) dampen = 0.1; 
            else if(i < 3) dampen = i / 3; 
            else if(i > this.numSegments - 3) dampen = (this.numSegments - i) / 3; 

            let wiggle = Math.sin(this.moveTimer * 1.5 - i * 0.5) * (this.size * 0.6) * dampen;
            
            let segX = -Math.cos(this.currentAngle) * distBehind + Math.cos(this.currentAngle + Math.PI/2) * wiggle;
            let segY = -Math.sin(this.currentAngle) * distBehind + Math.sin(this.currentAngle + Math.PI/2) * wiggle;
            
            this.points[i] = { x: segX, y: segY };
        }

        this.mesh.position.set(this.x, terrainCurrent.elevation + 2, this.y);
        
        for(let i = 0; i < this.numSegments; i++) {
            this.bodyMeshes[i].position.set(this.points[i].x, 0, this.points[i].y);
            
            if (i === 0) {
                this.bodyMeshes[i].rotation.y = -this.currentAngle;
            }
            
            if (this.snakeType === 'rattle' && i === this.numSegments - 1) {
                this.rattleMesh.position.set(this.points[i].x - Math.cos(this.currentAngle)*2, 0, this.points[i].y - Math.sin(this.currentAngle)*2);
                this.rattleMesh.rotation.y = -this.currentAngle + Math.sin(Date.now() * 0.05) * 0.5;
            }
        }
    }
}

class BrownSnake extends SnakeBase {
    constructor(x, y, size) {
        super(x, y, size, 'brown');
    }
}

class RattleSnake extends SnakeBase {
    constructor(x, y, size) {
        super(x, y, size, 'rattle');
    }
}