// planelite lite/stick.js
if (!Assets.stick) { Assets.stick = new Image(); Assets.stick.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="34" rx="12" ry="4" fill="rgba(0,0,0,0.3)"/><rect x="18" y="4" width="4" height="28" rx="2" fill="#5d4037"/></svg>`); }

class Stick {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5;
        this.type = 'stick';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;

        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.stickMat) {
                const tex = new THREE.TextureLoader().load(Assets.stick.src);
                window.Assets3D.stickMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.stickMat);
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
        if (!this.active || !Assets.stick) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.stick, -this.size / 2, -this.size * 0.85, this.size, this.size);
        ctx.restore();
    }
}