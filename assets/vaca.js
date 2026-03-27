// planelite lite/assets/vaca.js

if (!Assets.vaca) {
    Assets.vaca = new Image();
    
    const vacaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#d4d4d4"/>
            </linearGradient>
            <linearGradient id="spotGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#3a3a3a"/>
                <stop offset="100%" stop-color="#1a1a1a"/>
            </linearGradient>
            <linearGradient id="udderGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffd1dc"/>
                <stop offset="100%" stop-color="#ffb6c1"/>
            </linearGradient>
            <linearGradient id="hoofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#555555"/>
                <stop offset="100%" stop-color="#222222"/>
            </linearGradient>
            <linearGradient id="hornGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fdf5e6"/>
                <stop offset="100%" stop-color="#d2b48c"/>
            </linearGradient>
        </defs>

        <path d="M 45 95 C 20 100, 15 130, 25 155" fill="none" stroke="url(#bodyGrad)" stroke-width="6" stroke-linecap="round"/>
        <path d="M 21 150 C 15 160, 35 170, 29 150 Z" fill="url(#spotGrad)"/>

        <g fill="#b0b0b0">
            <path d="M 65 130 L 60 165 L 75 165 L 80 130 Z"/>
            <path d="M 60 165 L 60 175 L 75 175 L 75 165 Z" fill="url(#hoofGrad)"/>
            <path d="M 125 130 L 120 165 L 135 165 L 140 130 Z"/>
            <path d="M 120 165 L 120 175 L 135 175 L 135 165 Z" fill="url(#hoofGrad)"/>
        </g>

        <path d="M 85 135 C 85 155, 115 155, 115 135 Z" fill="url(#udderGrad)"/>
        <path d="M 92 148 L 92 155 M 100 150 L 100 157 M 108 148 L 108 155" stroke="#e68a9c" stroke-width="3" stroke-linecap="round"/>

        <path d="M 45 85 C 55 60, 125 65, 140 85 C 150 100, 150 125, 135 140 C 115 155, 60 155, 45 140 C 30 125, 30 105, 45 85 Z" fill="url(#bodyGrad)"/>
        
        <g fill="url(#spotGrad)">
            <path d="M 50 85 C 65 75, 80 105, 60 120 C 45 110, 35 95, 50 85 Z"/>
            <path d="M 100 70 C 125 65, 135 85, 125 105 C 110 115, 90 95, 100 70 Z"/>
            <path d="M 75 125 C 90 120, 100 145, 85 152 C 70 148, 65 135, 75 125 Z"/>
        </g>

        <g fill="url(#bodyGrad)">
            <path d="M 55 135 L 50 170 L 65 170 L 70 135 Z"/>
            <path d="M 50 170 L 50 180 L 65 180 L 65 170 Z" fill="url(#hoofGrad)"/>
            <path d="M 115 135 L 110 170 L 125 170 L 130 135 Z"/>
            <path d="M 110 170 L 110 180 L 125 180 L 125 170 Z" fill="url(#hoofGrad)"/>
        </g>

        <g>
            <path d="M 125 75 C 120 50, 165 50, 165 75 C 175 105, 165 120, 145 120 C 125 120, 115 105, 125 75 Z" fill="url(#bodyGrad)"/>
            <path d="M 128 65 C 145 55, 160 80, 140 100 C 120 95, 120 75, 128 65 Z" fill="url(#spotGrad)"/>
            
            <path d="M 128 72 C 105 60, 105 85, 130 82 Z" fill="url(#bodyGrad)"/>
            <path d="M 126 74 C 112 66, 112 80, 128 79 Z" fill="#ffb6c1"/>
            <path d="M 162 72 C 185 60, 185 85, 160 82 Z" fill="url(#bodyGrad)"/>
            <path d="M 164 74 C 178 66, 178 80, 162 79 Z" fill="#ffb6c1"/>
            
            <path d="M 135 60 C 130 35, 115 40, 115 35 C 125 30, 140 45, 145 55 Z" fill="url(#hornGrad)"/>
            <path d="M 155 60 C 160 35, 175 40, 175 35 C 165 30, 150 45, 145 55 Z" fill="url(#hornGrad)"/>

            <path d="M 128 95 C 125 80, 165 80, 162 95 C 165 115, 125 115, 128 95 Z" fill="url(#udderGrad)"/>
            
            <ellipse cx="138" cy="100" rx="4" ry="6" fill="#c46a7a" transform="rotate(-20 138 100)"/>
            <ellipse cx="152" cy="100" rx="4" ry="6" fill="#c46a7a" transform="rotate(20 152 100)"/>
            
            <circle cx="135" cy="80" r="5" fill="#fff"/>
            <circle cx="136" cy="80" r="2.5" fill="#000"/>
            <circle cx="135" cy="79" r="1" fill="#fff"/>

            <circle cx="155" cy="80" r="5" fill="#fff"/>
            <circle cx="154" cy="80" r="2.5" fill="#000"/>
            <circle cx="153" cy="79" r="1" fill="#fff"/>
        </g>
    </svg>`;
    
    Assets.vaca.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(vacaSvg);
}

class Vaca {
    constructor(x, y, size) {
        this.x = x; 
        this.y = y; 
        this.size = size;
        this.active = true; 
        this.health = 5;
        this.speed = 0.9; 
        this.targetX = x; 
        this.targetY = y;
        this.moveTimer = 0;

        this.mesh = new THREE.Group();
        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined') scene.add(this.mesh);

        // Desfase inicial más corto para que empiecen a mugir casi enseguida
        this.mooTimer = Math.random() * 300 + 100; 
        this.mooSounds = null;
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.targetX < this.x) ctx.scale(-1, 1);
        
        let bounce = Math.abs(Math.sin(this.moveTimer)) * 2;
        const renderSize = this.size * 2.2;
        
        ctx.drawImage(Assets.vaca, -renderSize/2, -renderSize + bounce, renderSize, renderSize);
        ctx.restore();
    }

    update() {
        if (!this.active) {
            if (this.mesh && this.mesh.parent) scene.remove(this.mesh);
            return;
        }

        this.moveTimer += 0.08;
        
        if (Math.random() < 0.01) {
            this.targetX = this.x + (Math.random() - 0.5) * 150;
            this.targetY = this.y + (Math.random() - 0.5) * 150;
        }
        
        let dx = this.targetX - this.x;
        let dy = this.targetY - this.y;
        let dist = Math.hypot(dx, dy);
        
        if (dist > this.speed) {
            this.x += (dx/dist) * this.speed;
            this.y += (dy/dist) * this.speed;
        }

        if (this.mesh) {
            let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
            this.mesh.position.set(this.x, terr.elevation, this.y);
        }

        this.mooTimer--;
        if (this.mooTimer <= 0) {
            // Cadencia mucho mayor: entre 3 y 10 segundos aprox.
            this.mooTimer = Math.random() * 500 + 400;
            
            if (!this.mooSounds && typeof AudioSystem !== 'undefined' && AudioSystem.listener && AudioSystem.soundsBuffer['vaca_moo_1']) {
                this.mooSounds = [];
                for (let i = 1; i <= 4; i++) {
                    let s = AudioSystem.attachSpatialSound(this.mesh, `vaca_moo_${i}`, {
                        maxDistance: 6000,    // Límite de corte absoluto del motor
                        refDistance: 300,     // Volumen al 100% hasta alejarte 300 unidades
                        rolloffFactor: 1.2,   // Decaimiento mucho más natural
                        distanceModel: 'inverse',
                        loop: false,
                        volume: 1.5           // Volumen multiplicado para mayor pegada
                    });
                    if (s) this.mooSounds.push(s);
                }
            }

            if (this.mooSounds && this.mooSounds.length > 0) {
                let randomSound = this.mooSounds[Math.floor(Math.random() * this.mooSounds.length)];
                if (!randomSound.isPlaying) {
                    randomSound.setPlaybackRate(0.95 + Math.random() * 0.1);
                    randomSound.play();
                }
            }
        }
    }
}