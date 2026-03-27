// planelite lite/assets/camaleon.js

if (!Assets.camaleon) {
    Assets.camaleon = new Image();
    
    const camaleonSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <path d="M 40 120 Q 20 100 40 80 Q 80 60 130 80 Q 160 100 150 130 L 130 130 Q 140 110 110 100 Q 80 100 60 120 Z" fill="#4CAF50"/>
        <circle cx="135" cy="85" r="12" fill="#4CAF50" stroke="#388E3C" stroke-width="2"/>
        <circle cx="138" cy="85" r="4" fill="#000"/>
        <path d="M 40 120 Q 10 130 30 150 Q 50 160 50 140" fill="none" stroke="#388E3C" stroke-width="5" stroke-linecap="round"/>
        <rect x="70" y="125" width="6" height="15" rx="3" fill="#388E3C"/>
        <rect x="110" y="125" width="6" height="15" rx="3" fill="#388E3C"/>
    </svg>`;
    
    Assets.camaleon.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(camaleonSvg);
}

class Camaleon {
    constructor(x, y, size) {
        this.x = x; this.y = y; this.size = size;
        this.type = 'enemy'; this.active = true;
        this.health = 1; this.speed = 0.8;
        this.moveTimer = 0; this.targetX = x; this.targetY = y;
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        if (this.targetX < this.x) ctx.scale(-1, 1);
        // Efecto camuflaje (semi-transparente)
        ctx.globalAlpha = 0.7;
        const renderSize = this.size * 1.5;
        ctx.drawImage(Assets.camaleon, -renderSize/2, -renderSize/2, renderSize, renderSize);
        ctx.restore();
    }

    update() {
        let dx = this.targetX - this.x;
        let dy = this.targetY - this.y;
        let dist = Math.hypot(dx, dy);
        if (dist > this.speed) {
            this.x += (dx/dist) * this.speed;
            this.y += (dy/dist) * this.speed;
        } else if (Math.random() < 0.01) {
            this.targetX = this.x + (Math.random() - 0.5) * 200;
            this.targetY = this.y + (Math.random() - 0.5) * 200;
        }
    }
}