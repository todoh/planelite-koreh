// planelite lite/assets/cannabis.js

if (!Assets.cannabis) { 
    Assets.cannabis = new Image(); 
    Assets.cannabis.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M 20 35 L 20 20" stroke="#2e7d32" stroke-width="2"/><path d="M 20 20 Q 25 5 20 5 Q 15 5 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 30 10 32 15 Q 30 25 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 10 10 8 15 Q 10 25 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 35 20 35 25 Q 25 30 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 5 20 5 25 Q 15 30 20 20 Z" fill="#4caf50"/></svg>`); 
}

class Cannabis {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = (size || 15) * 1.5;
        this.type = 'cannabis';
        this.solid = false;
        this.collectable = true;
        this.active = true;
    }

    update() {
        if (!this.active) return;
        
        if (!this.sprite3D && typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            if (!window.Assets3D.cannabisMat) {
                const tex = new THREE.TextureLoader().load(Assets.cannabis.src);
                window.Assets3D.cannabisMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D.cannabisMat);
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
        if (!this.active || !Assets.cannabis) return;
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.drawImage(Assets.cannabis, -this.size / 2, -this.size * 0.85, this.size, this.size);
        ctx.restore();
    }
}