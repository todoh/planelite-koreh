// planelite lite/assets/wheat.js

if (!Assets.wheat) { 
    Assets.wheat = new Image(); 
    Assets.wheat.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M 20 35 L 20 10" stroke="#d4ac0d" stroke-width="2"/><ellipse cx="16" cy="20" rx="3" ry="6" fill="#f1c40f" transform="rotate(-30 16 20)"/><ellipse cx="24" cy="20" rx="3" ry="6" fill="#f1c40f" transform="rotate(30 24 20)"/><ellipse cx="16" cy="12" rx="3" ry="6" fill="#f1c40f" transform="rotate(-30 16 12)"/><ellipse cx="24" cy="12" rx="3" ry="6" fill="#f1c40f" transform="rotate(30 24 12)"/><ellipse cx="20" cy="6" rx="3" ry="6" fill="#f1c40f"/></svg>`); 
}

class Wheat {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = (size || 15) * 1.5;
        this.type = 'wheat';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;
        
        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.wheatMat) {
                const tex = new THREE.TextureLoader().load(Assets.wheat.src);
                window.Assets3D.wheatMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.wheatMat);
            this.sprite3D.scale.set(this.size, this.size, 1);
            this.sprite3D.position.set(this.x, this.size / 2, this.y);
            scene.add(this.sprite3D);
        }

        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist < (player.size/2 + this.size)) {
            this.active = false;
            if (player.inventory[this.type] !== undefined) player.inventory[this.type]++;
            else player.inventory[this.type] = 1;
            if (typeof updateUI === 'function') updateUI();
        }
    }

    draw(ctx) {
        if (!this.active || !Assets.wheat) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.wheat, -this.size / 2, -this.size * 0.85, this.size, this.size);
        ctx.restore();
    }
}