// planelite lite/tree.js

class Tree {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        // Tamaño base aumentado para que se vea más imponente
        this.size = size || 160; 
        // Nueva proporción de altura basada en el nuevo SVG (200x275)
        this.height = this.size * 1.375; 
        this.type = 'tree';
        this.solid = true; // AHORA SÍ BLOQUEA AL JUGADOR
        this.health = 3; 
        this.active = true;
        this.sprite3D = null;

        // --- CREACIÓN DEL OBJETO PLANO 3D ---
        if (window.Assets3D && window.Assets3D.treeMat) {
            this.sprite3D = new THREE.Sprite(window.Assets3D.treeMat);
            this.sprite3D.scale.set(this.size, this.height, 1);
            this.sprite3D.position.set(x, this.height / 2, y);
            scene.add(this.sprite3D);
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (typeof Assets !== 'undefined' && Assets.tree && Assets.tree.complete) {
            // El ajuste de posición (-0.92) asegura que la base del tronco toque el suelo correctamente
            ctx.drawImage(Assets.tree, -this.size / 2, -this.height * 0.92, this.size, this.height);
        } else {
            ctx.fillStyle = '#5d4037'; 
            ctx.fillRect(-5, -20, 10, 20);
            ctx.fillStyle = '#27ae60'; 
            ctx.beginPath();
            ctx.arc(0, -30, 15, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    update() {
        if (this.sprite3D) {
            this.sprite3D.visible = isFirstPerson;
        }
    }

    remove() {
        this.active = false;
        if (this.sprite3D) {
            scene.remove(this.sprite3D);
        }
    }
}