// planelite lite/enemy.js

// Registramos el SVG del enemigo Fantasma Oscuro
if (!Assets.enemy) {
    Assets.enemy = new Image();
    const enemySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
            <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="rgba(255,0,0,0.8)" />
                <stop offset="100%" stop-color="rgba(255,0,0,0)" />
            </radialGradient>
        </defs>
        <ellipse cx="50" cy="95" rx="25" ry="5" fill="rgba(0,0,0,0.4)"/>
        
        <path d="M 35 30 Q 50 5 65 30 L 75 80 L 70 70 L 65 85 L 55 75 L 50 90 L 45 70 L 35 85 L 30 75 Z" fill="#0d0d0d"/>

        <path d="M 30 35 Q 50 -5 70 35 Q 85 60 80 85 L 75 75 L 68 95 L 60 80 L 50 90 L 40 75 L 32 95 L 25 75 L 20 85 Q 15 60 30 35 Z" fill="#1a1c20"/>

        <path d="M 40 40 Q 50 70 32 95 Q 40 80 50 90 Q 60 70 68 95 Q 65 75 80 85 Q 70 60 70 35" stroke="#111" stroke-width="2" fill="none"/>
        <path d="M 50 45 Q 45 70 40 75" stroke="#111" stroke-width="2" fill="none"/>
        <path d="M 50 45 Q 55 70 60 80" stroke="#111" stroke-width="2" fill="none"/>

        <circle cx="42" cy="42" r="10" fill="url(#eyeGlow)"/>
        <ellipse cx="42" cy="42" rx="4" ry="6" fill="#ff0000"/>
        <ellipse cx="42" cy="42" rx="1.5" ry="3" fill="#ffffff"/>

        <circle cx="58" cy="42" r="10" fill="url(#eyeGlow)"/>
        <ellipse cx="58" cy="42" rx="4" ry="6" fill="#ff0000"/>
        <ellipse cx="58" cy="42" rx="1.5" ry="3" fill="#ffffff"/>
        
        <path d="M 20 60 L 15 65 L 18 58 Z" fill="#1a1c20"/>
        <path d="M 80 70 L 85 75 L 82 68 Z" fill="#1a1c20"/>
    </svg>`;
    Assets.enemy.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(enemySvg);
}

class Enemy {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size || 40; 
        this.type = 'enemy';
        this.solid = false;
        this.collectable = false;
        this.speed = 3.5;
        this.active = true;
        this.maxHealth = 2;
        this.health = 2;
        this.knockbackX = 0;
        this.knockbackY = 0;
        this.dying = false; 
        this.moveTimer = Math.random() * 100; // Offset para la animación de levitación

        this.mesh = new THREE.Group();
        
        // --- Modelo 3D del Enemigo ---
        this.modelGroup = new THREE.Group();
        
        const darkMat = new THREE.MeshLambertMaterial({ color: 0x1a1c20 });
        const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });

        const bodyGeo = new THREE.ConeGeometry(12, 35, 16);
        const body = new THREE.Mesh(bodyGeo, darkMat);
        body.position.y = 17.5;
        body.castShadow = true;
        this.modelGroup.add(body);

        const headGeo = new THREE.SphereGeometry(10, 16, 16);
        const head = new THREE.Mesh(headGeo, darkMat);
        head.position.y = 35;
        head.castShadow = true;
        this.modelGroup.add(head);

        const eyeGeo = new THREE.SphereGeometry(2, 8, 8);
        const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
        eyeL.position.set(-4, 36, 8.5);
        const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
        eyeR.position.set(4, 36, 8.5);
        this.modelGroup.add(eyeL);
        this.modelGroup.add(eyeR);

        this.mesh.add(this.modelGroup);

        // --- Nube de Muerte ---
        this.cloudGroup = new THREE.Group();
        this.cloudMat = new THREE.MeshLambertMaterial({ color: 0x444444, transparent: true, opacity: 1 });
        const puffGeo = new THREE.SphereGeometry(8, 8, 8);
        
        for(let i=0; i<4; i++) {
            let puff = new THREE.Mesh(puffGeo, this.cloudMat);
            puff.position.set(
                (Math.random() - 0.5) * 15, 
                (Math.random() - 0.5) * 15 + 20, 
                (Math.random() - 0.5) * 15
            );
            this.cloudGroup.add(puff);
        }
        this.cloudGroup.visible = false;
        this.mesh.add(this.cloudGroup);

        // --- Barra de Vida 3D ---
        let renderSize = this.size * 2.5;
        this.hpGroup = new THREE.Group();
        const bg = new THREE.Mesh(new THREE.PlaneGeometry(35, 5), new THREE.MeshBasicMaterial({color: 0xe74c3c}));
        this.hpFill = new THREE.Mesh(new THREE.PlaneGeometry(35, 5), new THREE.MeshBasicMaterial({color: 0x2ecc71}));
        this.hpFill.position.z = 0.1;
        this.hpGroup.add(bg);
        this.hpGroup.add(this.hpFill);
        this.hpGroup.position.y = renderSize + 10;
        this.hpGroup.visible = false;
        this.mesh.add(this.hpGroup);

        if (typeof scene !== 'undefined') {
            scene.add(this.mesh);
        }
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Efecto de levitación fantasmal en 2D
        this.moveTimer += 0.05;
        let floatOffset = Math.sin(this.moveTimer) * 6;
        
        // Volteo si mira hacia la izquierda
        let facingRight = (player.x > this.x);
        if (!facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.enemy && Assets.enemy.complete) {
            // Dibujamos un poco más grande el sprite para que destaque e intimide
            ctx.drawImage(Assets.enemy, -this.size * 0.75, -this.size * 1.5 + floatOffset, this.size * 1.5, this.size * 1.5);
        } else {
            // Fallback genérico en caso de que tarde en cargar
            ctx.fillStyle = '#1a1c20';
            ctx.beginPath();
            ctx.arc(0, -this.size/2 + floatOffset, this.size/2, 0, Math.PI*2);
            ctx.fill();
        }
        
        // Render de barra de HP en 2D (visible cuando está dañado)
        if (this.health < this.maxHealth && this.health > 0) {
            let hpWidth = 35;
            let hpHeight = 5;
            let currentHpWidth = (this.health / this.maxHealth) * hpWidth;
            
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(-hpWidth/2, -this.size * 1.6 + floatOffset - 10, hpWidth, hpHeight);
            
            ctx.fillStyle = '#2ecc71';
            ctx.fillRect(-hpWidth/2, -this.size * 1.6 + floatOffset - 10, currentHpWidth, hpHeight);
        }
        
        ctx.restore();
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
            return;
        }

        if (this.dying) {
            this.cloudGroup.scale.addScalar(0.04);
            this.cloudGroup.position.y += 0.5;
            this.cloudMat.opacity -= 0.03;
            this.cloudGroup.rotation.y += 0.05;

            if (this.cloudMat.opacity <= 0) {
                this.active = false;
            }
            return; 
        }

        if (this.health <= 0) {
            this.dying = true;
            this.modelGroup.visible = false; 
            this.hpGroup.visible = false;    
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

        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        const minDist = (player.size / 2) + (this.size / 2);
        
        let terrainCurrent = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        let currentSpeed = this.speed;

        if (dist < 400) { 
            let edx = (player.x - this.x) / dist;
            let edy = (player.y - this.y) / dist;
            
            let angle = -Math.atan2(edy, edx) + Math.PI/2;
            this.modelGroup.rotation.y += (angle - this.modelGroup.rotation.y) * 0.1;
            
            if (dist > minDist) {
                let nextX = this.x + edx * currentSpeed;
                let nextY = this.y + edy * currentSpeed;
                
                // Comprobaciones de colisión normales
                let colX = checkCollision(nextX - this.size/2, this.y - this.size/2, this.size);
                let colY = checkCollision(this.x - this.size/2, nextY - this.size/2, this.size);

                // Comprobaciones de terreno para que no entren al agua (la tratan como pared sólida)
                let terrainX = typeof getTerrainData === 'function' ? getTerrainData(nextX, this.y) : { elevation: 0 };
                let terrainY = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextY) : { elevation: 0 };

                // Solo se mueve si no hay colisión física Y la elevación del terreno indica que no es agua
                if (!colX && terrainX.elevation >= 0) this.x = nextX;
                if (!colY && terrainY.elevation >= 0) this.y = nextY;
            }
            
            if (dist <= minDist + 2) {
                if (player.invulnerableTimer === 0) {
                    player.health -= 25;
                    player.invulnerableTimer = 60;
                    if (typeof updateUI === 'function') updateUI();
                    
                    if (player.health <= 0) {
                        player.health = player.maxHealth;
                        player.x = 0;
                        player.y = 0;

                        if (typeof getTerrainData === 'function') {
                            while (getTerrainData(player.x, player.y).elevation < 0) {
                                player.x += 40;
                                player.y += 40;
                            }
                        }

                        player.inventory.berry = Math.floor(player.inventory.berry / 2);
                        player.inventory.mushroom = Math.floor(player.inventory.mushroom / 2);
                        player.inventory.stick = Math.floor(player.inventory.stick / 2);
                        player.inventory.stoneItem = Math.floor(player.inventory.stoneItem / 2);
                        targetPos = null;
                        if (typeof updateUI === 'function') updateUI();
                    }
                }
            }
        }

        // Renderizado visual en 3D ajustando la altura y añadiendo levitación sincronizada
        this.mesh.position.set(this.x, terrainCurrent.elevation + Math.sin(this.moveTimer) * 3, this.y);
        
        // Lógica de la barra de HP en 3D
        if (this.health < this.maxHealth) {
            this.hpGroup.visible = true;
            this.hpFill.scale.x = this.health / this.maxHealth;
            this.hpFill.position.x = - (35 - 35 * (this.health / this.maxHealth)) / 2;
            if (typeof camera !== 'undefined' && camera.quaternion) {
                this.hpGroup.quaternion.copy(camera.quaternion); 
            }
        } else {
            this.hpGroup.visible = false;
        }
    }
}