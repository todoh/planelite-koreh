// planelite lite/assets/pavo_real.js

if (!Assets.pavoRealFolded) {
    Assets.pavoRealFolded = new Image();
    Assets.pavoRealDisplay = new Image();
    
    // SVG Pavo Real - Cola Plegada (Caminando/Huyendo)
    // Rediseño hiperrealista (Sin filtros problemáticos de caja delimitadora)
    const pavoFoldedSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
            <radialGradient id="bodyIridescenceGrad" cx="40%" cy="40%" r="70%">
                <stop offset="0%" stop-color="#00ffff"/>
                <stop offset="15%" stop-color="#00ced1"/>
                <stop offset="45%" stop-color="#0000cd"/>
                <stop offset="70%" stop-color="#00008b"/>
                <stop offset="90%" stop-color="#000040"/>
                <stop offset="100%" stop-color="#000010"/>
            </radialGradient>
            
            <linearGradient id="tailFoldedDetailedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#2e8b57"/>
                <stop offset="30%" stop-color="#228b22"/>
                <stop offset="60%" stop-color="#006400"/>
                <stop offset="85%" stop-color="#004d00"/>
                <stop offset="100%" stop-color="#001a00"/>
            </linearGradient>
            
            <pattern id="footScales" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#a0522d" opacity="0.6"/>
                <circle cx="2" cy="2" r="0.8" fill="#8b4513" opacity="0.8"/>
            </pattern>
            
            <symbol id="ocellusDetailed" viewBox="0 0 20 20">
                <ellipse cx="10" cy="10" rx="9" ry="11" fill="#daa520" stroke="#8b4513" stroke-width="0.5"/>
                <ellipse cx="10" cy="10" rx="7" ry="9" fill="#228b22"/>
                <ellipse cx="10" cy="10" rx="5" ry="7" fill="#0000cd"/>
                <ellipse cx="10" cy="10" rx="3" ry="5" fill="#00ffff"/>
                <ellipse cx="10" cy="10" rx="2" ry="3" fill="#000000"/>
                <ellipse cx="10" cy="10" rx="1.2" ry="1.8" fill="#ffffff" opacity="0.7"/>
            </symbol>
            
            <symbol id="crestFeather" viewBox="0 0 10 20">
                <path d="M 5 20 L 5 4 Q 5 2, 7 2 Q 9 2, 9 4 Q 9 6, 7 6 Q 5 6, 5 4" stroke="#333" stroke-width="0.5" fill="none"/>
                <ellipse cx="7" cy="4" rx="1.5" ry="2" fill="#00ffff"/>
                <ellipse cx="7" cy="4" rx="0.5" ry="0.7" fill="#000000"/>
            </symbol>
        </defs>
        
        <g>
            <g fill="url(#footScales)" stroke="#8b4513" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M 75 120 L 70 160 L 55 165 L 70 160 L 65 170 L 70 160 L 80 165 L 70 160 L 70 175 Z"/>
                <path d="M 95 120 L 95 160 L 80 165 L 95 160 L 90 170 L 95 160 L 105 165 L 95 160 L 95 175 Z" fill="#6b3410" stroke="#6b3410"/>
            </g>
            
            <g>
                <path d="M 100 110 Q 160 120 195 155 Q 160 170 90 135 Z" fill="url(#tailFoldedDetailedGrad)" stroke="#004d00" stroke-width="0.5"/>
                
                <use href="#ocellusDetailed" x="110" y="115" width="10" height="12" transform="rotate(-15 110 115)"/>
                <use href="#ocellusDetailed" x="130" y="125" width="12" height="15" transform="rotate(-10 130 125)"/>
                <use href="#ocellusDetailed" x="150" y="135" width="15" height="18" transform="rotate(-5 150 135)"/>
                <use href="#ocellusDetailed" x="175" y="145" width="18" height="22"/>
            </g>
            
            <path d="M 60 70 Q 35 105 70 135 Q 115 135 110 90 Q 95 60 60 70 Z" fill="url(#bodyIridescenceGrad)"/>
            
            <g>
                <path d="M 65 75 Q 75 45 55 35 Q 35 45 55 80 Z" fill="url(#bodyIridescenceGrad)"/>
                <path d="M 55 35 Q 60 25 50 20 Q 40 18 35 30 L 55 35 Z" fill="url(#bodyIridescenceGrad)"/>
                
                <g fill="#daa520" stroke="#b8860b" stroke-width="0.5">
                    <path d="M 38 30 L 22 33 L 38 38 Z"/>
                    <path d="M 38 33 L 25 35 L 38 35 Z" fill="#b8860b"/>
                </g>
                
                <circle cx="44" cy="28" r="3" fill="#000000"/> 
                <circle cx="44" cy="28" r="2.2" fill="#daa520"/> 
                <circle cx="44" cy="28" r="1.5" fill="#000000"/> 
                <circle cx="43" cy="27" r="1" fill="#ffffff"/> 
                <circle cx="45" cy="29" r="0.4" fill="#ffffff" opacity="0.6"/> 
                
                <g>
                    <use href="#crestFeather" x="48" y="15" width="6" height="12"/>
                    <use href="#crestFeather" x="51" y="16" width="6" height="12"/>
                    <use href="#crestFeather" x="54" y="18" width="6" height="12"/>
                </g>
            </g>
        </g>
    </svg>`;

    // SVG Pavo Real - Cola Desplegada (Display de Cortejo/Defensa)
    const pavoDisplaySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
            <radialGradient id="bodyIridescenceGrad" cx="40%" cy="40%" r="70%">
                <stop offset="0%" stop-color="#00ffff"/>
                <stop offset="15%" stop-color="#00ced1"/>
                <stop offset="45%" stop-color="#0000cd"/>
                <stop offset="70%" stop-color="#00008b"/>
                <stop offset="90%" stop-color="#000040"/>
                <stop offset="100%" stop-color="#000010"/>
            </radialGradient>
            
            <radialGradient id="tailFanDetailedGrad" cx="50%" cy="100%" r="90%">
                <stop offset="0%" stop-color="#001a00"/> 
                <stop offset="15%" stop-color="#004d00"/> 
                <stop offset="40%" stop-color="#228b22"/> 
                <stop offset="65%" stop-color="#2e8b57"/> 
                <stop offset="85%" stop-color="#3cb371"/> 
                <stop offset="100%" stop-color="#8fbc8f"/> 
            </radialGradient>
            
            <pattern id="footScales" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#a0522d" opacity="0.6"/>
                <circle cx="2" cy="2" r="0.8" fill="#8b4513" opacity="0.8"/>
            </pattern>
            
            <symbol id="ocellusDetailed" viewBox="0 0 20 20">
                <ellipse cx="10" cy="10" rx="9" ry="11" fill="#daa520" stroke="#8b4513" stroke-width="0.5"/>
                <ellipse cx="10" cy="10" rx="7" ry="9" fill="#228b22"/>
                <ellipse cx="10" cy="10" rx="5" ry="7" fill="#0000cd"/>
                <ellipse cx="10" cy="10" rx="3" ry="5" fill="#00ffff"/>
                <ellipse cx="10" cy="10" rx="2" ry="3" fill="#000000"/>
                <ellipse cx="10" cy="10" rx="1.2" ry="1.8" fill="#ffffff" opacity="0.7"/>
            </symbol>
            
            <symbol id="crestFeather" viewBox="0 0 10 20">
                <path d="M 5 20 L 5 4 Q 5 2, 7 2 Q 9 2, 9 4 Q 9 6, 7 6 Q 5 6, 5 4" stroke="#333" stroke-width="0.5" fill="none"/>
                <ellipse cx="7" cy="4" rx="1.5" ry="2" fill="#00ffff"/>
                <ellipse cx="7" cy="4" rx="0.5" ry="0.7" fill="#000000"/>
            </symbol>
        </defs>
        
        <g>
            <path d="M 100 155 C 10 155, 5 15, 100 15 C 195 15, 190 155, 100 155 Z" fill="url(#tailFanDetailedGrad)" stroke="#004d00" stroke-width="0.5"/>
            
            <g stroke="rgba(0,100,0,0.5)" stroke-width="1.5" stroke-linecap="round">
                <line x1="100" y1="135" x2="100" y2="25"/>
                <line x1="100" y1="135" x2="65" y2="30"/>
                <line x1="100" y1="135" x2="135" y2="30"/>
                <line x1="100" y1="135" x2="35" y2="55"/>
                <line x1="100" y1="135" x2="165" y2="55"/>
                <line x1="100" y1="135" x2="25" y2="95"/>
                <line x1="100" y1="135" x2="175" y2="95"/>
                <line x1="100" y1="135" x2="20" y2="125"/>
                <line x1="100" y1="135" x2="180" y2="125"/>
            </g>

            <g>
                <use href="#ocellusDetailed" x="90" y="30" width="20" height="24"/>
                <use href="#ocellusDetailed" x="60" y="35" width="20" height="24" transform="rotate(-15 70 47)"/>
                <use href="#ocellusDetailed" x="120" y="35" width="20" height="24" transform="rotate(15 130 47)"/>
                
                <use href="#ocellusDetailed" x="35" y="55" width="20" height="24" transform="rotate(-30 45 67)"/>
                <use href="#ocellusDetailed" x="145" y="55" width="20" height="24" transform="rotate(30 155 67)"/>
                <use href="#ocellusDetailed" x="20" y="85" width="20" height="24" transform="rotate(-50 30 97)"/>
                <use href="#ocellusDetailed" x="160" y="85" width="20" height="24" transform="rotate(50 170 97)"/>
                
                <use href="#ocellusDetailed" x="15" y="120" width="20" height="24" transform="rotate(-70 25 132)"/>
                <use href="#ocellusDetailed" x="165" y="120" width="20" height="24" transform="rotate(70 175 132)"/>
                
                <use href="#ocellusDetailed" x="75" y="65" width="18" height="22" transform="rotate(-10 84 76)"/>
                <use href="#ocellusDetailed" x="105" y="65" width="18" height="22" transform="rotate(10 114 76)"/>
                <use href="#ocellusDetailed" x="50" y="85" width="18" height="22" transform="rotate(-20 59 96)"/>
                <use href="#ocellusDetailed" x="130" y="85" width="18" height="22" transform="rotate(20 139 96)"/>
                
                <use href="#ocellusDetailed" x="40" y="130" width="16" height="20" transform="rotate(-80 48 140)"/>
                <use href="#ocellusDetailed" x="140" y="130" width="16" height="20" transform="rotate(80 148 140)"/>
            </g>
        </g>

        <g fill="url(#footScales)" stroke="#8b4513" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 85 145 L 80 185 L 65 190 L 80 185 L 75 195 L 80 185 L 90 190 L 80 185 L 80 200 Z"/>
            <path d="M 115 145 L 115 185 L 100 190 L 115 185 L 110 195 L 115 185 L 125 190 L 115 185 L 115 200 Z" fill="#6b3410" stroke="#6b3410"/>
        </g>

        <g>
            <path d="M 100 70 Q 70 100 85 145 L 115 145 Q 130 100 100 70 Z" fill="url(#bodyIridescenceGrad)"/>
            <g>
                <path d="M 100 80 Q 85 60 95 35 Q 100 25 105 35 Q 115 60 100 80 Z" fill="url(#bodyIridescenceGrad)"/>
                <path d="M 100 35 Q 105 25 100 20 Q 95 18 90 30 L 100 35 Z" fill="url(#bodyIridescenceGrad)"/>
                
                <polygon points="95,37 105,37 100,47" fill="#daa520" stroke="#b8860b" stroke-width="0.5"/>
                
                <g>
                    <circle cx="94" cy="33" r="3" fill="#000000"/>
                    <circle cx="94" cy="33" r="2.2" fill="#daa520"/>
                    <circle cx="94" cy="33" r="1.5" fill="#000000"/>
                    <circle cx="93" cy="32" r="1" fill="#ffffff"/>
                </g>
                <g>
                    <circle cx="106" cy="33" r="3" fill="#000000"/>
                    <circle cx="106" cy="33" r="2.2" fill="#daa520"/>
                    <circle cx="106" cy="33" r="1.5" fill="#000000"/>
                    <circle cx="105" cy="32" r="1" fill="#ffffff"/>
                </g>

                <g>
                    <use href="#crestFeather" x="90" y="20" width="6" height="12"/>
                    <use href="#crestFeather" x="97" y="19" width="6" height="12"/>
                    <use href="#crestFeather" x="104" y="20" width="6" height="12"/>
                </g>
            </g>
        </g>
    </svg>`;

    Assets.pavoRealFolded.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pavoFoldedSvg);
    Assets.pavoRealDisplay.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pavoDisplaySvg);
}

class PavoReal {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size || 25;
        this.type = 'enemy'; 
        this.solid = false;
        this.collectable = false;
        
        this.maxHealth = 3; 
        this.health = 3;
        this.active = true;
        this.dying = false;
        this.deathTimer = 1.0;
        this.knockbackX = 0;
        this.knockbackY = 0;
        
        this.speed = 0.9; 
        this.fleeSpeed = 3.5; 
        this.targetX = x;
        this.targetY = y;
        
        this.state = 'IDLE'; // Estados: IDLE, WALK, DISPLAY, FLEE
        this.stateTimer = Math.random() * 100;
        this.moveTimer = 0;
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas de forma segura
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.dying) {
            ctx.globalAlpha = Math.max(0, this.deathTimer);
            let scaleDeath = 1 + (1 - this.deathTimer) * 0.4;
            ctx.scale(scaleDeath, scaleDeath);
        }

        // Sombra dinámica limpia manejada por el canvas (sin filtros SVG)
        let shadowSize = this.state === 'DISPLAY' ? 1.5 : 1;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(0, 5, (this.size / 1.5) * shadowSize, (this.size / 2.5) * shadowSize, 0, 0, Math.PI * 2);
        ctx.fill();

        let facingRight = (this.targetX > this.x);
        
        // El abanico es simétrico y mira al frente, no hacemos flip horizontal
        if (this.state !== 'DISPLAY' && !facingRight) {
            ctx.scale(-1, 1);
        }

        let isLoaded = typeof Assets !== 'undefined' && Assets.pavoRealFolded && Assets.pavoRealFolded.complete;
        
        if (isLoaded) {
            let bounce = 0;
            const renderSize = this.size * 2.2; 
            
            if (this.state === 'DISPLAY') {
                // Ligero balanceo majestuoso
                let sway = Math.sin(this.moveTimer * 0.5) * 0.05;
                ctx.rotate(sway);
                ctx.drawImage(Assets.pavoRealDisplay, -renderSize / 2, -renderSize / 1.1, renderSize, renderSize);
            } else {
                if (this.state === 'WALK' || this.state === 'FLEE') {
                    bounce = Math.abs(Math.sin(this.moveTimer * 2)) * 4;
                    let walkPitch = Math.sin(this.moveTimer * 2) * 0.08;
                    ctx.rotate(walkPitch);
                } else {
                    // Respiración en IDLE
                    bounce = Math.sin(Date.now() * 0.002) * 1.5;
                }
                ctx.drawImage(Assets.pavoRealFolded, -renderSize / 2, -renderSize / 1.15 - bounce, renderSize, renderSize);
            }
        } else {
            // Fallback Genérico
            ctx.fillStyle = this.state === 'DISPLAY' ? '#3cb371' : '#0000cd';
            ctx.beginPath();
            ctx.ellipse(0, -this.size, this.size/1.5, this.size/2, 0, 0, Math.PI*2);
            ctx.fill();
        }
        
        // Barra de Vida
        if (this.health < this.maxHealth && this.health > 0 && !this.dying) {
            let hpWidth = 40;
            let hpHeight = 6;
            let currentHpWidth = (this.health / this.maxHealth) * hpWidth;
            let barY = -this.size * 2 - 15;

            // Para asegurar que la barra de vida no se voltee si el pavo se da la vuelta
            if (this.state !== 'DISPLAY' && !facingRight) {
                ctx.scale(-1, 1);
            }

            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(-hpWidth/2 - 2, barY - 2, hpWidth + 4, hpHeight + 4);
            
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(-hpWidth/2 - 1, barY - 1, hpWidth + 2, hpHeight + 2);

            ctx.fillStyle = '#8b0000';
            ctx.fillRect(-hpWidth/2, barY, hpWidth, hpHeight);
            
            let gradient = ctx.createLinearGradient(-hpWidth/2, barY, -hpWidth/2, barY + hpHeight);
            gradient.addColorStop(0, '#2ecc71');
            gradient.addColorStop(0.5, '#27ae60');
            gradient.addColorStop(1, '#1e8449');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(-hpWidth/2, barY, currentHpWidth, hpHeight);
            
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
                        spawnEntityNetworked('Meat', this.x, this.y, {size: 10});
                        if (Math.random() > 0.4) spawnEntityNetworked('Meat', this.x + 5, this.y, {size: 10});
                    } else if (typeof worldEntities !== 'undefined') {
                        worldEntities.push(new Meat(this.x, this.y, 10));
                        if (Math.random() > 0.4) worldEntities.push(new Meat(this.x + 5, this.y, 10));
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

        // Aplicar Knockback
        if (Math.abs(this.knockbackX) > 0.1 || Math.abs(this.knockbackY) > 0.1) {
            let nextKx = this.x + this.knockbackX;
            let nextKy = this.y + this.knockbackY;
            let terrKx = typeof getTerrainData === 'function' ? getTerrainData(nextKx, this.y) : { elevation: 0 };
            let terrKy = typeof getTerrainData === 'function' ? getTerrainData(this.x, nextKy) : { elevation: 0 };

            if (typeof checkCollision === 'function' && !checkCollision(nextKx - this.size/2, this.y - this.size/2, this.size) && terrKx.elevation >= 0) this.x = nextKx;
            if (typeof checkCollision === 'function' && !checkCollision(this.x - this.size/2, nextKy - this.size/2, this.size) && terrKy.elevation >= 0) this.y = nextKy;
            
            this.knockbackX *= 0.8;
            this.knockbackY *= 0.8;
            
            this.state = 'FLEE';
        }

        if (typeof player !== 'undefined') {
            const distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);

            if (distToPlayer < 120 || this.health < this.maxHealth) {
                this.state = 'FLEE';
                let dx = this.x - player.x;
                let dy = this.y - player.y;
                let len = Math.hypot(dx, dy);
                if (len === 0) { dx = 1; dy = 0; len = 1; }
                
                this.targetX = this.x + (dx / len) * this.fleeSpeed;
                this.targetY = this.y + (dy / len) * this.fleeSpeed;
                
            } else if (distToPlayer >= 120 && distToPlayer < 280 && this.health === this.maxHealth) {
                this.state = 'DISPLAY';
                this.targetX = player.x; 
            } else if (this.state === 'FLEE' && distToPlayer > 350) {
                this.state = 'IDLE';
                this.stateTimer = 100;
            } else if (this.state !== 'FLEE') {
                this._handleWandering();
            }
        } else {
            this._handleWandering();
        }

        this._executeMovement();
    }

    _handleWandering() {
        if (this.state === 'DISPLAY') {
            this.state = 'IDLE';
            this.stateTimer = 50;
        }

        this.stateTimer--;
        if (this.stateTimer <= 0) {
            if (this.state === 'IDLE') {
                this.state = 'WALK';
                this.targetX = this.x + (Math.random() - 0.5) * 200;
                this.targetY = this.y + (Math.random() - 0.5) * 200;
                this.stateTimer = 80 + Math.random() * 100;
            } else {
                this.state = 'IDLE';
                this.stateTimer = 100 + Math.random() * 200;
            }
        }
    }

    _executeMovement() {
        if (this.state === 'DISPLAY') {
            this.moveTimer += 0.05; 
            return;
        }

        if (this.state === 'IDLE') {
            this.moveTimer += 0.02;
            return;
        }

        let currentSpeed = this.state === 'FLEE' ? this.fleeSpeed : this.speed;
        let dx = this.targetX - this.x;
        let dy = this.targetY - this.y;
        let dist = Math.hypot(dx, dy);

        if (dist > currentSpeed) {
            let moveX = (dx / dist) * currentSpeed;
            let moveY = (dy / dist) * currentSpeed;
            
            let nextX = this.x + moveX;
            let nextY = this.y + moveY;

            let colX = typeof checkCollision === 'function' ? checkCollision(nextX - this.size/2, this.y - this.size/2, this.size) : false;
            let colY = typeof checkCollision === 'function' ? checkCollision(this.x - this.size/2, nextY - this.size/2, this.size) : false;
            let terr = typeof getTerrainData === 'function' ? getTerrainData(nextX, nextY) : { elevation: 0 };
            
            if (terr.elevation >= 0) {
                if (!colX) this.x = nextX;
                if (!colY) this.y = nextY;
                this.moveTimer += (this.state === 'FLEE') ? 0.3 : 0.1;
            } else {
                if (this.state !== 'FLEE') {
                    this.state = 'IDLE';
                    this.stateTimer = 30;
                } else {
                    this.targetX = this.x + (Math.random() - 0.5) * 300;
                    this.targetY = this.y + (Math.random() - 0.5) * 300;
                }
            }
        } else if (this.state === 'WALK') {
            this.state = 'IDLE';
            this.stateTimer = 50 + Math.random() * 100;
        }
    }
}