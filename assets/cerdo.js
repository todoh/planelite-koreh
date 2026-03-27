// planelite lite/assets/cerdo.js

if (!Assets.cerdo) {
    Assets.cerdo = new Image();
    
    const cerdoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
            <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stop-color="#ffe4e1"/>
                <stop offset="60%" stop-color="#f48fb1"/>
                <stop offset="95%" stop-color="#c2185b"/>
                <stop offset="100%" stop-color="#880e4f"/>
            </radialGradient>
            <linearGradient id="legGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#d81b60"/>
                <stop offset="70%" stop-color="#880e4f"/>
                <stop offset="100%" stop-color="#212121"/>
            </linearGradient>
            <radialGradient id="snoutGrad" cx="40%" cy="40%" r="60%">
                <stop offset="0%" stop-color="#ffb6c1"/>
                <stop offset="100%" stop-color="#d81b60"/>
            </radialGradient>
        </defs>
        
        <path d="M 70 130 C 65 150, 55 170, 60 180 C 65 180, 70 175, 75 160 C 80 140, 80 130, 80 130 Z" fill="url(#legGrad)"/>
        <path d="M 130 130 C 125 150, 115 170, 120 180 C 125 180, 130 175, 135 160 C 140 140, 140 130, 140 130 Z" fill="url(#legGrad)"/>
        
        <path d="M 50 110 C 40 60, 130 50, 160 80 C 180 100, 160 150, 110 150 C 70 150, 40 140, 50 110 Z" fill="url(#bodyGrad)"/>
        
        <path d="M 130 70 C 160 60, 190 80, 190 110 C 190 135, 150 145, 130 135 Z" fill="url(#bodyGrad)"/>
        
        <path d="M 85 135 C 80 155, 70 185, 75 190 C 80 190, 85 185, 90 165 C 95 145, 95 135, 95 135 Z" fill="url(#legGrad)"/>
        <path d="M 145 135 C 140 155, 130 185, 135 190 C 140 190, 145 185, 150 165 C 155 145, 155 135, 155 135 Z" fill="url(#legGrad)"/>
        
        <ellipse cx="185" cy="115" rx="14" ry="18" fill="url(#snoutGrad)" transform="rotate(15 185 115)"/>
        <ellipse cx="188" cy="108" rx="3" ry="6" fill="#4a0018" transform="rotate(15 188 108)"/>
        <ellipse cx="192" cy="120" rx="3" ry="6" fill="#4a0018" transform="rotate(15 192 120)"/>
        
        <path d="M 155 92 C 158 90, 162 90, 165 92 C 162 95, 158 95, 155 92 Z" fill="#212121"/>
        <circle cx="160" cy="92.5" r="2.5" fill="#1a0000"/>
        <circle cx="161" cy="91.5" r="1" fill="#ffffff"/>
        
        <path d="M 150 75 C 140 50, 160 45, 165 65 C 170 80, 155 85, 150 75 Z" fill="url(#snoutGrad)" stroke="#880e4f" stroke-width="1"/>
        <path d="M 135 70 C 120 50, 105 65, 125 80 Z" fill="#ad1457" stroke="#880e4f" stroke-width="1"/>
        
        <path d="M 52 95 C 20 70, 5 110, 25 115 C 40 120, 35 90, 20 100" fill="none" stroke="url(#legGrad)" stroke-width="4" stroke-linecap="round"/>
        
        <path d="M 65 75 C 100 60, 140 65, 155 80" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.4" stroke-linecap="round" filter="blur(1px)"/>
        <path d="M 60 140 C 90 150, 130 145, 150 130" fill="none" stroke="#4a0018" stroke-width="8" opacity="0.3" stroke-linecap="round" filter="blur(2px)"/>
        
        <path d="M 80 90 Q 90 100 85 110 M 110 85 Q 120 95 115 105 M 100 115 Q 110 125 105 135" fill="none" stroke="#c2185b" stroke-width="1" opacity="0.5"/>
    </svg>`;
    
    Assets.cerdo.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cerdoSvg);
}

class Cerdo {
    constructor(x, y, size) {
        this.x = x; this.y = y; this.size = size;
        this.type = 'enemy';
        this.isPrey = true; // Etiqueta para ecosistema
        this.active = true; this.health = 3;
        this.speed = 1.2; this.fleeSpeed = 3.5;
        this.targetX = x; this.targetY = y;
        this.moveTimer = 0;
        this.idleTimer = 0;
    }

    draw(ctx) {
        if (!this.active) return;
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);
        if (this.targetX < this.x) ctx.scale(-1, 1);
        let bounce = Math.abs(Math.sin(this.moveTimer)) * 3;
        const renderSize = this.size * 1.8;
        ctx.drawImage(Assets.cerdo, -renderSize/2, -renderSize + bounce, renderSize, renderSize);
        ctx.restore();
    }

    update() {
        if (!this.active) return;
        if (this.health <= 0) {
            this.active = false;
            if (typeof worldEntities !== 'undefined') worldEntities.push(new Meat(this.x, this.y, 15));
            return;
        }

        // ECOSISTEMA: Radar de depredadores
        let nearestPredator = null;
        let minPredDist = 300;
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
        
        if (nearestPredator && minPredDist < 300) fleeTarget = nearestPredator;
        else if (distToPlayer < 200) fleeTarget = player;

        if (fleeTarget) {
            let dx = this.x - fleeTarget.x;
            let dy = this.y - fleeTarget.y;
            let len = Math.hypot(dx, dy);
            if (len === 0) { dx = 1; dy = 0; len = 1; }
            
            this.targetX = this.x + (dx / len) * 200;
            this.targetY = this.y + (dy / len) * 200;
            
            let nextX = this.x + (dx / len) * this.fleeSpeed;
            let nextY = this.y + (dy / len) * this.fleeSpeed;
            
            let terr = typeof getTerrainData === 'function' ? getTerrainData(nextX, nextY) : { elevation: 0 };
            if (terr.elevation >= 0) {
                this.x = nextX;
                this.y = nextY;
                this.moveTimer += 0.3;
            }
        } else {
            if (this.idleTimer > 0) {
                this.idleTimer--;
                if (this.idleTimer <= 0) {
                    this.targetX = this.x + (Math.random() - 0.5) * 200;
                    this.targetY = this.y + (Math.random() - 0.5) * 200;
                }
                this.moveTimer += 0.05;
            } else {
                let dx = this.targetX - this.x;
                let dy = this.targetY - this.y;
                let dist = Math.hypot(dx, dy);
                if (dist > this.speed) {
                    let moveX = (dx/dist) * this.speed;
                    let moveY = (dy/dist) * this.speed;
                    let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x + moveX, this.y + moveY) : { elevation: 0 };
                    
                    if (terr.elevation >= 0) {
                        this.x += moveX;
                        this.y += moveY;
                        this.moveTimer += 0.1;
                    } else {
                        this.idleTimer = 40;
                    }
                } else {
                    this.idleTimer = 80 + Math.random() * 100;
                }
            }
        }
    }
}