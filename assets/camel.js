// planelite lite/assets/camel.js

if (!Assets.camel) {
    Assets.camel = new Image();
    
    // SVG Ultra Realista generado 100% por código
    const camelSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
            <radialGradient id="bodyGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#D4A373"/>
                <stop offset="60%" stop-color="#B5835A"/>
                <stop offset="100%" stop-color="#8B5A2B"/>
            </radialGradient>
            <linearGradient id="legGradFront" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#B5835A"/>
                <stop offset="70%" stop-color="#7A5230"/>
                <stop offset="100%" stop-color="#4A3018"/>
            </linearGradient>
            <linearGradient id="legGradBack" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#8B5A2B"/>
                <stop offset="70%" stop-color="#5C4033"/>
                <stop offset="100%" stop-color="#2D1A11"/>
            </linearGradient>
            <radialGradient id="humpGrad" cx="50%" cy="30%" r="60%">
                <stop offset="0%" stop-color="#E6B88A"/>
                <stop offset="70%" stop-color="#A07045"/>
                <stop offset="100%" stop-color="#5C4033"/>
            </radialGradient>
            
            <filter id="furTexture" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="4" result="noise"/>
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.25 0" in="noise" result="coloredNoise"/>
                <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture"/>
                <feBlend mode="multiply" in="texture" in2="SourceGraphic"/>
            </filter>
            
            <filter id="shadowBlur">
                <feGaussianBlur stdDeviation="3"/>
            </filter>
        </defs>
        
        <ellipse cx="100" cy="185" rx="65" ry="10" fill="rgba(0,0,0,0.4)" filter="url(#shadowBlur)"/>
        
        <g filter="url(#furTexture)">
            <path d="M 50 120 Q 40 150 45 175 L 55 175 Q 50 150 65 120 Z" fill="url(#legGradBack)"/>
            <path d="M 43 172 L 57 172 L 54 182 L 46 182 Z" fill="#2D1A11"/>
            
            <path d="M 135 120 Q 125 150 130 175 L 140 175 Q 135 150 150 120 Z" fill="url(#legGradBack)"/>
            <path d="M 128 172 L 142 172 L 139 182 L 131 182 Z" fill="#2D1A11"/>

            <path d="M 40 85 Q 25 105 30 130" stroke="url(#legGradBack)" stroke-width="5" fill="none" stroke-linecap="round"/>
            <path d="M 26 125 L 34 125 L 30 145 Z" fill="#3E2723"/>

            <path d="M 40 85 Q 25 115 55 135 L 135 135 Q 165 115 150 85 Q 135 95 95 95 Q 55 95 40 85 Z" fill="url(#bodyGrad)"/>

            <path d="M 50 90 Q 65 25 95 90 Z" fill="url(#humpGrad)"/>
            <path d="M 90 90 Q 115 25 140 90 Z" fill="url(#humpGrad)"/>
            
            <path d="M 140 95 Q 120 115 100 115" stroke="rgba(0,0,0,0.15)" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 80 95 Q 60 115 50 110" stroke="rgba(0,0,0,0.15)" stroke-width="3" fill="none" stroke-linecap="round"/>

            <path d="M 55 110 Q 45 145 52 182 L 64 182 Q 62 145 75 110 Z" fill="url(#legGradFront)"/>
            <ellipse cx="58" cy="148" rx="8" ry="10" fill="url(#bodyGrad)"/>
            <path d="M 50 179 L 66 179 L 63 189 L 53 189 Z" fill="#2D1A11"/>

            <path d="M 130 110 Q 120 145 127 182 L 139 182 Q 137 145 150 110 Z" fill="url(#legGradFront)"/>
            <ellipse cx="133" cy="148" rx="8" ry="10" fill="url(#bodyGrad)"/>
            <path d="M 125 179 L 141 179 L 138 189 L 128 189 Z" fill="#2D1A11"/>

            <path d="M 140 90 Q 165 90 175 50 L 155 45 Q 145 75 125 80 Z" fill="url(#bodyGrad)"/>
            
            <path d="M 165 53 Q 185 43 195 55 Q 200 65 190 70 L 170 70 Q 160 70 165 53 Z" fill="#D4A373"/>
            <path d="M 170 67 Q 185 70 190 68 L 180 75 Q 170 75 165 70 Z" fill="#B5835A"/>
            
            <path d="M 190 58 Q 195 58 197 61" stroke="#4A3018" stroke-width="2" fill="none" stroke-linecap="round"/>
            <circle cx="193" cy="53" r="2.5" fill="#1A0F0A"/>
            
            <circle cx="170" cy="47" r="5" fill="#1A0F0A"/>
            <ellipse cx="171" cy="45" rx="2" ry="1.5" fill="#FFFFFF"/>
            <path d="M 163 43 Q 170 39 177 44" stroke="#3E2723" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 165 53 Q 170 55 175 52" stroke="rgba(0,0,0,0.3)" stroke-width="2" fill="none" stroke-linecap="round"/>
            
            <ellipse cx="155" cy="35" rx="9" ry="4" fill="url(#legGradBack)" transform="rotate(-25 155 35)"/>
            <ellipse cx="157" cy="37" rx="6" ry="2" fill="#E6B88A" transform="rotate(-25 157 37)"/>
            <ellipse cx="148" cy="38" rx="7" ry="3" fill="url(#legGradBack)" transform="rotate(15 148 38)"/>
        </g>
    </svg>`;
    
    Assets.camel.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(camelSvg);
}

class Camel {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'enemy'; 
        this.solid = true;
        this.collectable = false;
        
        this.maxHealth = 4; 
        this.health = 4;
        this.active = true;
        this.dying = false;
        this.deathTimer = 1.0;
        this.knockbackX = 0;
        this.knockbackY = 0;
        
        this.speed = 1.3; 
        this.fleeSpeed = 4.5; 
        this.targetX = x;
        this.targetY = y;
        this.idleTimer = Math.random() * 100;
        this.moveTimer = 0;
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.dying) {
            ctx.globalAlpha = Math.max(0, this.deathTimer);
            let scaleDeath = 1 + (1 - this.deathTimer) * 0.3;
            ctx.scale(scaleDeath, scaleDeath);
        }

        let facingRight = (this.targetX > this.x);
        if (!facingRight) {
            ctx.scale(-1, 1);
        }

        if (typeof Assets !== 'undefined' && Assets.camel && Assets.camel.complete) {
            let bounce = Math.abs(Math.sin(this.moveTimer)) * 5;
            const renderSize = this.size * 2.2; 
            
            // Inclinación suave al caminar
            let walkPitch = Math.sin(this.moveTimer) * 0.05;
            ctx.rotate(walkPitch);

            ctx.drawImage(Assets.camel, -renderSize / 2, -renderSize / 1.15 - bounce, renderSize, renderSize);
        } else {
            ctx.fillStyle = '#D2B48C';
            ctx.beginPath();
            ctx.ellipse(0, -this.size, this.size/1.5, this.size/2, 0, 0, Math.PI*2);
            ctx.fill();
        }
        
        // Render de barra de HP en 2D mejorada con estilo UI realista
        if (this.health < this.maxHealth && this.health > 0 && !this.dying) {
            let hpWidth = 46;
            let hpHeight = 8;
            let currentHpWidth = (this.health / this.maxHealth) * hpWidth;
            let bounce = Math.abs(Math.sin(this.moveTimer)) * 5;
            let barY = -this.size * 1.8 - bounce - 10;

            // Borde exterior metálico oscuro
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(-hpWidth/2 - 3, barY - 3, hpWidth + 6, hpHeight + 6);
            
            // Borde interior profundo
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(-hpWidth/2 - 1, barY - 1, hpWidth + 2, hpHeight + 2);

            // Fondo de la barra (daño recibido)
            ctx.fillStyle = '#8b0000';
            ctx.fillRect(-hpWidth/2, barY, hpWidth, hpHeight);
            
            // Barra de vida actual con gradiente
            let gradient = ctx.createLinearGradient(-hpWidth/2, barY, -hpWidth/2, barY + hpHeight);
            gradient.addColorStop(0, '#2ecc71');
            gradient.addColorStop(0.5, '#27ae60');
            gradient.addColorStop(1, '#1e8449');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(-hpWidth/2, barY, currentHpWidth, hpHeight);
            
            // Efecto de brillo superior para dar volumen 3D
            ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.fillRect(-hpWidth/2, barY, currentHpWidth, hpHeight / 2);
        }

        ctx.restore();
    }

    update() {
        if (!this.active) return;

        if (this.dying) {
            this.deathTimer -= 0.05;
            if (this.deathTimer <= 0) {
                this.active = false;
                if (typeof isMultiplayerActive === 'undefined' || !isMultiplayerActive || (typeof isHost !== 'undefined' && isHost)) {
                    if (typeof spawnEntityNetworked === 'function') {
                        spawnEntityNetworked('Meat', this.x - 5, this.y, {size: 15});
                        spawnEntityNetworked('Meat', this.x + 5, this.y, {size: 15});
                        if (Math.random() > 0.5) spawnEntityNetworked('Meat', this.x, this.y + 5, {size: 15});
                    } else if (typeof worldEntities !== 'undefined') {
                        worldEntities.push(new Meat(this.x - 5, this.y, 15));
                        worldEntities.push(new Meat(this.x + 5, this.y, 15));
                        if (Math.random() > 0.5) worldEntities.push(new Meat(this.x, this.y + 5, 15));
                    }
                }
            }
            return; 
        }

        if (this.health <= 0) {
            this.dying = true;
            this.deathTimer = 1.0;
            return;
        }

        if (Math.abs(this.knockbackX) > 0.1 || Math.abs(this.knockbackY) > 0.1) {
            let nextKx = this.x + this.knockbackX;
            let nextKy = this.y + this.knockbackY;
            let terrKx = typeof getTerrainData === 'function' ? getTerrainData(nextKx, this.y) : { elevation: 0 };
            let terrKy = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextKy) : { elevation: 0 };

            if (typeof checkCollision === 'function' && !checkCollision(nextKx - this.size/2, this.y - this.size/2, this.size) && terrKx.elevation >= 0) this.x = nextKx;
            if (typeof checkCollision === 'function' && !checkCollision(this.x - this.size/2, nextKy - this.size/2, this.size) && terrKy.elevation >= 0) this.y = nextKy;
            
            this.knockbackX *= 0.8;
            this.knockbackY *= 0.8;
        }

        let isMoving = false;
        
        if (typeof player !== 'undefined') {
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
                
                let colX = typeof checkCollision === 'function' ? checkCollision(nextX - this.size/2, this.y - this.size/2, this.size) : false;
                let colY = typeof checkCollision === 'function' ? checkCollision(this.x - this.size/2, nextY - this.size/2, this.size) : false;
                let terrainX = typeof getTerrainData === 'function' ? getTerrainData(nextX, this.y) : { elevation: 0 };
                let terrainY = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextY) : { elevation: 0 };

                if (!colX && terrainX.elevation >= 0) { this.x = nextX; isMoving = true; }
                if (!colY && terrainY.elevation >= 0) { this.y = nextY; isMoving = true; }

            } else {
                isMoving = this._handleWandering(isMoving);
            }
            
            if (isMoving) {
                this.moveTimer += (distToPlayer < 450) ? 0.35 : 0.15;
            } else {
                this.moveTimer += 0.05;
            }
        } else {
            isMoving = this._handleWandering(isMoving);
            if (isMoving) {
                this.moveTimer += 0.15;
            } else {
                this.moveTimer += 0.05;
            }
        }
    }

    _handleWandering(isMovingObj) {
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
                    isMovingObj = true;
                } else {
                    this.idleTimer = 40; 
                }
            } else {
                this.idleTimer = 100 + Math.random() * 200;
            }
        }
        return isMovingObj;
    }
}