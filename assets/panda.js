// planelite lite/assets/panda.js

// Registramos el SVG hiperrealista del Panda directamente en código
if (!Assets.panda) {
    Assets.panda = new Image();
    const pandaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="pandaWhite" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#d9d9d9"/>
            </linearGradient>
            <linearGradient id="pandaBlack" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#333333"/>
                <stop offset="100%" stop-color="#111111"/>
            </linearGradient>
            <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
            </radialGradient>
        </defs>
        <ellipse cx="50" cy="90" rx="32" ry="8" fill="rgba(0,0,0,0.3)"/>
        
        <path d="M 30 65 L 25 85 L 35 85 L 40 65 Z" fill="url(#pandaBlack)"/>
        <path d="M 60 65 L 65 85 L 75 85 L 70 65 Z" fill="url(#pandaBlack)"/>

        <ellipse cx="50" cy="60" rx="26" ry="22" fill="url(#pandaWhite)"/>
        
        <path d="M 22 45 Q 50 65 78 45 Q 85 30 70 25 Q 50 40 30 25 Q 15 30 22 45 Z" fill="url(#pandaBlack)"/>

        <path d="M 32 45 L 20 80 Q 25 85 30 80 L 42 45 Z" fill="url(#pandaBlack)"/>
        <path d="M 68 45 L 80 80 Q 75 85 70 80 L 58 45 Z" fill="url(#pandaBlack)"/>

        <circle cx="50" cy="32" r="20" fill="url(#pandaWhite)"/>

        <circle cx="34" cy="16" r="7" fill="url(#pandaBlack)"/>
        <circle cx="66" cy="16" r="7" fill="url(#pandaBlack)"/>
        <circle cx="34" cy="16" r="3" fill="#222"/>
        <circle cx="66" cy="16" r="3" fill="#222"/>

        <ellipse cx="40" cy="30" rx="7" ry="5" fill="url(#pandaBlack)" transform="rotate(-25 40 30)"/>
        <ellipse cx="60" cy="30" rx="7" ry="5" fill="url(#pandaBlack)" transform="rotate(25 60 30)"/>

        <circle cx="42" cy="29" r="2" fill="#fff"/>
        <circle cx="58" cy="29" r="2" fill="#fff"/>
        <circle cx="42" cy="29" r="1" fill="#000"/>
        <circle cx="58" cy="29" r="1" fill="#000"/>
        <circle cx="42.5" cy="28.5" r="0.5" fill="#fff"/>
        <circle cx="58.5" cy="28.5" r="0.5" fill="#fff"/>

        <ellipse cx="50" cy="38" rx="8" ry="6" fill="#f2f2f2"/>
        <ellipse cx="50" cy="36" rx="4" ry="2.5" fill="#111"/>
        <path d="M 50 38 L 50 42 M 46 42 Q 50 44 54 42" stroke="#111" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    </svg>`;
    Assets.panda.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pandaSvg);
}

class Panda {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'enemy'; 
        this.isPanda = true;
        this.isPredator = true; // Etiqueta de depredador para el ecosistema
        this.solid = true;
        this.collectable = false;
        
        // Atributos de vida
        this.maxHealth = 4;
        this.health = 4;
        this.active = true;
        this.dying = false;
        this.deathTimer = 1.0; 
        this.knockbackX = 0;
        this.knockbackY = 0;
        
        // Atributos de estado
        this.aggro = false;
        this.speed = 1.0;
        this.targetX = x;
        this.targetY = y;
        this.idleTimer = Math.random() * 100;
        this.moveTimer = 0;
        this.attackCooldown = 0;
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Animación de muerte en 2D
        if (this.dying) {
            ctx.globalAlpha = Math.max(0, this.deathTimer);
            let scaleDeath = 1 + (1 - this.deathTimer) * 0.3;
            ctx.scale(scaleDeath, scaleDeath);
        }
        
        // Animación de caminar/saltar
        this.moveTimer += 0.05; 
        let floatOffset = Math.sin(this.moveTimer) * 6;
        
        // Orientación
        let facingRight = (this.targetX > this.x);
        
        if (!facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.panda && Assets.panda.complete) {
            const renderSize = this.size * 2.2; 
            ctx.drawImage(Assets.panda, -renderSize / 2, -renderSize / 1.2 - floatOffset, renderSize, renderSize);
        } else {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.ellipse(0, -this.size, this.size/1.5, this.size/2, 0, 0, Math.PI*2);
            ctx.fill();
        }
        
        // Render de barra de HP en 2D
        if (this.health < this.maxHealth && this.health > 0 && !this.dying) {
            let hpWidth = 35;
            let hpHeight = 5;
            let currentHpWidth = (this.health / this.maxHealth) * hpWidth;
            
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(-hpWidth/2, -this.size * 1.6 - floatOffset - 10, hpWidth, hpHeight);
            
            ctx.fillStyle = '#2ecc71';
            ctx.fillRect(-hpWidth/2, -this.size * 1.6 - floatOffset - 10, currentHpWidth, hpHeight);
        }
        
        ctx.restore();
    }

    update() {
        if (!this.active) return;

        if (this.dying) {
            this.deathTimer -= 0.03;
            if (this.deathTimer <= 0) {
                this.active = false;
            }
            return; 
        }

        if (this.health <= 0) {
            this.dying = true;
            return;
        }

        if (this.attackCooldown > 0) this.attackCooldown--;

        if (this.health < this.maxHealth && !this.aggro) {
            this.aggro = true;
            this.speed = 3.5; 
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

        let isMoving = false;
        
        // SISTEMA DE ECOSISTEMA: Radar de presas
        let nearestPrey = null;
        let minPreyDist = 600;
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

        const distToPlayer = typeof player !== 'undefined' ? Math.hypot(player.x - this.x, player.y - this.y) : 9999;
        
        // Prioridad: Si hay una presa cercana, la persigue. Si no, pero está aggro y el jugador cerca, persigue al jugador.
        let huntTarget = null;
        if (nearestPrey) {
            huntTarget = nearestPrey;
            this.speed = 3.5; // Corre tras la presa
        } else if (this.aggro && distToPlayer < 600) {
            huntTarget = player;
        }

        if (huntTarget) {
            let dx = huntTarget.x - this.x;
            let dy = huntTarget.y - this.y;
            let dist = Math.hypot(dx, dy);
            
            if (dist > 0) {
                let edx = dx / dist;
                let edy = dy / dist;
                this.targetX = huntTarget.x;
                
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
                
                // Daño al objetivo
                if (dist <= minDist + 5 && this.attackCooldown <= 0) {
                    if (huntTarget === player && player.invulnerableTimer === 0) {
                        player.health -= 20;
                        player.invulnerableTimer = 60;
                        if (typeof updateUI === 'function') updateUI();
                    } else if (huntTarget.isPrey) {
                        huntTarget.health -= 2;
                    }
                    this.attackCooldown = 50; // Enfriamiento del mordisco
                }
            }
        } else {
            // Lógica pacífica (Deambular)
            if (this.speed === 3.5 && !this.aggro) this.speed = 1.0; // Vuelve a velocidad normal si no está aggro o cazando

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
                    } else {
                        this.idleTimer = 80; 
                    }
                } else {
                    this.idleTimer = 150 + Math.random() * 200;
                }
            }
        }

        if (isMoving) {
            this.moveTimer += (this.speed > 2) ? 0.3 : 0.15;
        }
    }
}