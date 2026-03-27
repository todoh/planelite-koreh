// planelite lite/assets/cabra.js

if (!Assets.cabra) {
    Assets.cabra = new Image();
    
    const cabraSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
            <linearGradient id="goatBody" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#E0E0E0"/>
                <stop offset="100%" stop-color="#A0A0A0"/>
            </linearGradient>
            <filter id="fur">
                <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="3" result="noise"/>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="3"/>
            </filter>
        </defs>
        <g filter="url(#fur)">
            <rect x="60" y="140" width="12" height="40" fill="#808080"/>
            <rect x="130" y="140" width="12" height="40" fill="#808080"/>
            <ellipse cx="100" cy="110" rx="60" ry="45" fill="url(#goatBody)"/>
            <rect x="80" y="140" width="12" height="40" fill="#A0A0A0"/>
            <rect x="110" y="140" width="12" height="40" fill="#A0A0A0"/>
            <path d="M 140 80 Q 180 70 170 120 L 140 110 Z" fill="url(#goatBody)"/>
            <path d="M 150 75 Q 160 40 180 30" stroke="#4A4A4A" stroke-width="6" fill="none"/>
            <path d="M 155 70 Q 165 35 185 25" stroke="#4A4A4A" stroke-width="6" fill="none"/>
            <path d="M 170 115 L 165 130 L 175 130 Z" fill="#E0E0E0"/>
            <circle cx="165" cy="85" r="3" fill="#000"/>
        </g>
    </svg>`;
    
    Assets.cabra.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cabraSvg);
}

class Cabra {
    constructor(x, y, size) {
        this.x = x; this.y = y; this.size = size;
        this.type = 'enemy'; this.solid = true;
        this.health = 3; this.maxHealth = 3;
        this.active = true; this.dying = false;
        this.deathTimer = 1.0; this.speed = 1.8;
        this.moveTimer = 0; this.idleTimer = Math.random() * 100;
        this.targetX = x; this.targetY = y;
        this.knockbackX = 0; this.knockbackY = 0;
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        if (this.dying) ctx.globalAlpha = this.deathTimer;
        if (this.targetX < this.x) ctx.scale(-1, 1);
        
        let bounce = Math.abs(Math.sin(this.moveTimer)) * 4;
        const renderSize = this.size * 2;
        ctx.drawImage(Assets.cabra, -renderSize/2, -renderSize + bounce, renderSize, renderSize);
        ctx.restore();
    }

    update() {
        if (!this.active) return;
        if (this.dying) {
            this.deathTimer -= 0.05;
            if (this.deathTimer <= 0) {
                this.active = false;
                if (typeof worldEntities !== 'undefined') worldEntities.push(new Meat(this.x, this.y, 15));
            }
            return;
        }
        if (this.health <= 0) { this.dying = true; return; }

        let isMoving = false;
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
                this.x += (dx/dist) * this.speed;
                this.y += (dy/dist) * this.speed;
                isMoving = true;
            } else { this.idleTimer = 120; }
        }
        this.moveTimer += isMoving ? 0.2 : 0.05;
    }
}