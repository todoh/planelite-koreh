// planelite lite/assets/rock.js

// Definición global del material 3D para rocas, paredes de cuevas y minas
const rockMat = new THREE.MeshLambertMaterial({ color: 0x7f8c8d });

class Rock {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size || 50;
        this.type = 'rock';
        this.solid = true; // AHORA SÍ BLOQUEA AL JUGADOR
        this.health = 3; 
        this.active = true;
        this.sprite3D = null;

        // --- CREACIÓN DEL OBJETO PLANO 3D ---
        if (window.Assets3D && window.Assets3D.rockMat) {
            this.sprite3D = new THREE.Sprite(window.Assets3D.rockMat);
            this.sprite3D.scale.set(this.size, this.size, 1);
            this.sprite3D.position.set(x, this.size / 2, y);
            scene.add(this.sprite3D);
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (typeof Assets !== 'undefined' && Assets.rock && Assets.rock.complete) {
            ctx.drawImage(Assets.rock, -this.size / 2, -this.size * 0.85, this.size, this.size);
        } else {
            ctx.fillStyle = 'gray';
            ctx.beginPath();
            ctx.ellipse(0, -10, this.size/2, 15, 0, 0, Math.PI*2);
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