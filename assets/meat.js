// planelite lite/meat.js
if (!Assets.meat) { Assets.meat = new Image(); Assets.meat.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="34" rx="14" ry="5" fill="rgba(0,0,0,0.3)"/><rect x="6" y="22" width="28" height="6" rx="3" fill="#eeeeee"/><circle cx="8" cy="22" r="3" fill="#eeeeee"/><circle cx="8" cy="28" r="3" fill="#eeeeee"/><circle cx="32" cy="22" r="3" fill="#eeeeee"/><circle cx="32" cy="28" r="3" fill="#eeeeee"/><rect x="12" y="16" width="16" height="16" rx="4" fill="#e74c3c"/></svg>`); }

class Meat {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5;
        this.type = 'meat';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;

        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.meatMat) {
                const tex = new THREE.TextureLoader().load(Assets.meat.src);
                window.Assets3D.meatMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.meatMat);
            this.sprite3D.scale.set(this.size, this.size, 1);
            this.sprite3D.position.set(this.x, this.size / 2, this.y);
            scene.add(this.sprite3D);
        }

        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist < (player.size/2 + this.size)) {
            this.active = false;
            if (player.inventory[this.type] !== undefined) player.inventory[this.type]++;
            if (typeof updateUI === 'function') updateUI();
        }
    }

    draw(ctx) {
        if (!this.active || !Assets.meat) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.meat, -this.size / 2, -this.size * 0.85, this.size, this.size);
        ctx.restore();
    }
}