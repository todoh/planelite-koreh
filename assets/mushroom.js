// planelite lite/mushroom.js
if (!Assets.mushroom) { Assets.mushroom = new Image(); Assets.mushroom.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="16" y="20" width="8" height="16" rx="4" fill="#eeeeee"/><path d="M 4 20 Q 20 0 36 20 Z" fill="#e53935"/></svg>`); }

class Mushroom {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5;
        this.type = 'mushroom';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;

        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.mushroomMat) {
                const tex = new THREE.TextureLoader().load(Assets.mushroom.src);
                window.Assets3D.mushroomMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.mushroomMat);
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
        if (!this.active || !Assets.mushroom) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.mushroom, -this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}