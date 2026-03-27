// planelite lite/assets/flowers.js

// Registro de los 5 tipos de flores con sus SVG
if (!Assets.flower_white) { 
    const flowerTypes = {
        white: { name: 'Margarita', svg: `<circle cx="50" cy="50" r="15" fill="#f1c40f"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(0 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(45 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(90 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(135 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(180 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(225 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(270 50 50)"/><path d="M50 10 Q60 30 50 50 Q40 30 50 10 Z" fill="white" transform="rotate(315 50 50)"/>` },
        purple: { name: 'Lavanda', svg: `<rect x="45" y="10" width="10" height="60" rx="5" fill="#9b59b6"/><circle cx="50" cy="20" r="8" fill="#8e44ad"/><circle cx="50" cy="40" r="8" fill="#8e44ad"/><circle cx="50" cy="60" r="8" fill="#8e44ad"/>` },
        yellow: { name: 'Girasol', svg: `<circle cx="50" cy="50" r="20" fill="#3e2723"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(0 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(30 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(60 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(90 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(120 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(150 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(180 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(210 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(240 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(270 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(300 50 50)"/><path d="M50 0 L60 40 L50 50 L40 40 Z" fill="#f1c40f" transform="rotate(330 50 50)"/>` },
        blue: { name: 'Orquidea', svg: `<ellipse cx="50" cy="50" rx="30" ry="15" fill="#3498db" transform="rotate(45 50 50)"/><ellipse cx="50" cy="50" rx="30" ry="15" fill="#3498db" transform="rotate(-45 50 50)"/><circle cx="50" cy="50" r="10" fill="#2980b9"/>` },
        red: { name: 'Amapola', svg: `<circle cx="35" cy="50" r="20" fill="#e74c3c"/><circle cx="65" cy="50" r="20" fill="#e74c3c"/><circle cx="50" cy="35" r="20" fill="#e74c3c"/><circle cx="50" cy="65" r="20" fill="#e74c3c"/><circle cx="50" cy="50" r="10" fill="black"/>` }
    };

    Object.keys(flowerTypes).forEach(key => {
        const type = flowerTypes[key];
        Assets['flower_' + key] = new Image();
        const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="120" viewBox="0 0 100 120">
            <rect x="48" y="60" width="4" height="60" fill="#2d5a21"/>
            <path d="M50 80 Q30 70 20 90" fill="none" stroke="#2d5a21" stroke-width="3"/>
            ${type.svg}
        </svg>`;
        Assets['flower_' + key].src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fullSvg);
        Assets['flower_' + key].displayName = type.name;
    });
}

class Flower {
    constructor(x, y, variant = 'white') {
        this.x = x;
        this.y = y;
        this.variant = variant;
        this.size = 30 + Math.random() * 10;
        this.height = this.size * 1.2;
        this.type = 'flower_' + variant; 
        this.solid = false;
        this.collectable = true;
        this.active = true;
        this.sprite3D = null;

        if (typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            const matKey = 'flowerMat_' + variant;
            if (!window.Assets3D[matKey]) {
                const tex = new THREE.TextureLoader().load(Assets[this.type].src);
                window.Assets3D[matKey] = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D[matKey]);
            this.sprite3D.scale.set(this.size, this.height, 1);
            this.sprite3D.position.set(x, this.height / 2, y);
            scene.add(this.sprite3D);
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        const img = Assets[this.type];
        if (img && img.complete) {
            ctx.drawImage(img, -this.size / 2, -this.height * 0.9, this.size, this.height);
        }
        ctx.restore();
    }

    update() {
        if (!this.active) return;

        if (this.sprite3D) {
            this.sprite3D.visible = isFirstPerson;
        }

        // Lógica de recolección
        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist < (player.size/2 + this.size/2)) {
            this.active = false;
            player.inventory[this.type] = (player.inventory[this.type] || 0) + 1;
            if (typeof updateUI === 'function') updateUI();
            if (typeof showLootNotification === 'function') showLootNotification(this.type, 1);
        }
    }

    remove() {
        this.active = false;
        if (this.sprite3D) {
            scene.remove(this.sprite3D);
        }
    }
}