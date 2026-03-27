// planelite lite/wood.js
if (!Assets.wood) { Assets.wood = new Image(); Assets.wood.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="34" rx="14" ry="5" fill="rgba(0,0,0,0.3)"/><rect x="8" y="20" width="24" height="12" rx="3" fill="#5d4037"/><ellipse cx="8" cy="26" rx="3" ry="6" fill="#d7ccc8"/><ellipse cx="32" cy="26" rx="3" ry="6" fill="#5d4037"/></svg>`); }

class Wood {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 2.5;
        this.type = 'wood';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;

        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.woodMat) {
                const tex = new THREE.TextureLoader().load(Assets.wood.src);
                window.Assets3D.woodMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.woodMat);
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
        if (!this.active || !Assets.wood) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.wood, -this.size / 2, -this.size * 0.85, this.size, this.size);
        ctx.restore();
    }
}