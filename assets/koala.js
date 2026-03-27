// planelite lite/assets/koala.js

if (!Assets.koala) {
    Assets.koala = new Image();
    
    const koalaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <circle cx="70" cy="70" r="25" fill="#9E9E9E"/> <circle cx="130" cy="70" r="25" fill="#9E9E9E"/> <circle cx="100" cy="100" r="45" fill="#BDBDBD"/> <ellipse cx="100" cy="110" rx="12" ry="18" fill="#333"/> <circle cx="85" cy="95" r="4" fill="#000"/> <circle cx="115" cy="95" r="4" fill="#000"/> <ellipse cx="100" cy="160" rx="40" ry="30" fill="#BDBDBD"/> </svg>`;
    
    Assets.koala.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(koalaSvg);
}

class Koala {
    constructor(x, y, size) {
        this.x = x; this.y = y; this.size = size;
        this.active = true; this.health = 2;
        this.speed = 0.5; // Muy lento
        this.targetX = x; this.targetY = y;
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        const renderSize = this.size * 1.8;
        ctx.drawImage(Assets.koala, -renderSize/2, -renderSize/1.2, renderSize, renderSize);
        ctx.restore();
    }

    update() {
        if (Math.random() < 0.005) {
            this.targetX = this.x + (Math.random() - 0.5) * 50;
            this.targetY = this.y + (Math.random() - 0.5) * 50;
        }
        let dx = this.targetX - this.x;
        let dy = this.targetY - this.y;
        if (Math.hypot(dx, dy) > 1) {
            this.x += (dx/Math.hypot(dx, dy)) * this.speed;
            this.y += (dy/Math.hypot(dx, dy)) * this.speed;
        }
    }
}