// planelite lite/berry.js

// --- SVGs Auto-Registrables ---
if (!Assets.berry) { Assets.berry = new Image(); Assets.berry.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#e53935"/><path d="M20 8 Q25 2 30 8" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`); }
if (!Assets.apple) { Assets.apple = new Image(); Assets.apple.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="22" r="14" fill="#c0392b"/><path d="M20 8 Q25 2 30 8" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`); }
if (!Assets.pear) { Assets.pear = new Image(); Assets.pear.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="24" rx="12" ry="14" fill="#a4de02"/><circle cx="20" cy="14" r="8" fill="#a4de02"/><path d="M20 6 Q25 0 30 6" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`); }
if (!Assets.lemon) { Assets.lemon = new Image(); Assets.lemon.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="20" rx="14" ry="10" fill="#f1c40f"/><path d="M20 10 Q25 4 30 10" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`); }
if (!Assets.orange) { Assets.orange = new Image(); Assets.orange.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#e67e22"/><path d="M20 6 Q25 0 30 6" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`); }

class Berry {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5; // Ajuste visual 2D
        this.type = 'berry';
        this.solid = false;
        this.collectable = true;
        this.active = true;
        this.assetKey = 'berry';
        this.rotation = Math.random() * Math.PI * 2;
    }

    update() {
        if (!this.active) return;
        
        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist < (player.size/2 + this.size)) {
            this.active = false;
            if (player.inventory[this.type] !== undefined) player.inventory[this.type]++;
            else player.inventory[this.type] = 1; 
            if (typeof updateUI === 'function') updateUI();
        }
    }

    draw(ctx) {
        if (!this.active || !Assets[this.assetKey]) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.drawImage(Assets[this.assetKey], -this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

class Apple extends Berry {
    constructor(x, y, size) { super(x, y, size); this.type = 'apple'; this.assetKey = 'apple'; }
}
class Pear extends Berry {
    constructor(x, y, size) { super(x, y, size); this.type = 'pear'; this.assetKey = 'pear'; }
}
class Lemon extends Berry {
    constructor(x, y, size) { super(x, y, size); this.type = 'lemon'; this.assetKey = 'lemon'; }
}
class Orange extends Berry {
    constructor(x, y, size) { super(x, y, size); this.type = 'orange'; this.assetKey = 'orange'; }
}