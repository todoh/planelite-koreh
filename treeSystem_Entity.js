// planelite lite/treeSystem_Entity.js

class Tree {
    constructor(x, y, size, configName = 'oak', isPlanted = false) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.configName = configName; 
        this.type = 'tree';
        this.solid = true;
        this.collectable = false;
        this.active = true;
        this.health = 3; 

        this.cfg = TreeConfigs[this.configName] || TreeConfigs['oak'];
        this.flipX = Math.random() > 0.5;

        // Máquina de estados botánica
        if (isPlanted) {
            this.state = 'SPROUT';
        } else {
            if (this.cfg.hasFruits) this.state = 'FRUITING';
            else if (this.cfg.hasFlowers) this.state = 'FLOWERING';
            else this.state = 'ADULT';
        }
        
        this.stageTimer = 0;
        this.stageDuration = 2000; 
        
        // Cooldown para soltar semillas (Ecosistema emergente)
        this.seedTimer = 5000 + Math.random() * 5000;

        getTreeImage(this.configName, ['SPROUT', 'GROWING'].includes(this.state) ? 'ADULT' : this.state);
    }

    advanceState() {
        if (this.state === 'SPROUT') this.state = 'GROWING';
        else if (this.state === 'GROWING') this.state = 'ADULT';
        else if (this.state === 'ADULT') {
            if (this.cfg.hasFlowers || this.cfg.hasFruits) this.state = 'FLOWERING';
        } else if (this.state === 'FLOWERING') {
            if (this.cfg.hasFruits) this.state = 'FRUITING';
            else this.state = 'ADULT'; 
        }
        getTreeImage(this.configName, ['SPROUT', 'GROWING'].includes(this.state) ? 'ADULT' : this.state);
    }

    // SISTEMA EMERGENTE: Expansión del bosque
    trySpread() {
        if (this.state !== 'ADULT' && this.state !== 'FRUITING') return;
        
        // Probabilidad muy baja por frame para no colapsar el juego
        if (Math.random() < 0.0002) {
            let angle = Math.random() * Math.PI * 2;
            let dist = 100 + Math.random() * 200;
            let sx = this.x + Math.cos(angle) * dist;
            let sy = this.y + Math.sin(angle) * dist;

            // Verificar si el suelo es apto (Bioma y colisión)
            let terr = typeof getTerrainData === 'function' ? getTerrainData(sx, sy) : { elevation: 0 };
            if (terr.elevation >= 0 && !checkCollision(sx - 10, sy - 10, 20)) {
                // Solo germina en biomas fértiles
                const fertileBiomes = ['Llanura', 'Bosque Mediterraneo', 'Bosque Japones', 'Pantano'];
                if (fertileBiomes.includes(terr.biome.name)) {
                    const newTree = new Tree(sx, sy, 80 + Math.random() * 40, this.configName, true);
                    worldEntities.push(newTree);
                }
            }
        }
    }

    update() {
        if (!this.active) return;

        // Crecimiento acelerado por la lluvia (Fenómeno emergente)
        let growthSpeed = 1;
        if (typeof WeatherSystem !== 'undefined' && WeatherSystem.rainIntensity > 0) {
            growthSpeed = 2.5; 
        }

        if (this.state !== 'ADULT' || this.cfg.hasFlowers || this.cfg.hasFruits) {
            if (this.state !== 'FRUITING') {
                this.stageTimer += growthSpeed;
                if (this.stageTimer >= this.stageDuration) {
                    this.stageTimer = 0;
                    this.advanceState();
                }
            }
        }

        // Intentar expandir el bosque
        this.trySpread();
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);

        // Efecto visual de viento en la copa del árbol (Fenómeno emergente)
        if (typeof WeatherSystem !== 'undefined') {
            let windSway = Math.sin(Date.now() * 0.002) * WeatherSystem.windForce * 0.1;
            ctx.rotate(windSway);
        }

        let renderS = this.size * 1.8; 
        let renderH = this.size * 2.5; 

        if (this.state === 'SPROUT') {
            let progress = this.stageTimer / this.stageDuration;
            let scale = 0.2 + 0.2 * progress;
            renderS *= scale; renderH *= scale;
        } else if (this.state === 'GROWING') {
            let progress = this.stageTimer / this.stageDuration;
            let scale = 0.4 + 0.6 * progress;
            renderS *= scale; renderH *= scale;
        }

        const stateToFetch = ['SPROUT', 'GROWING'].includes(this.state) ? 'ADULT' : this.state;
        const img = getTreeImage(this.configName, stateToFetch);

        if (this.flipX) ctx.scale(-1, 1);

        if (img && img.complete) {
            ctx.drawImage(img, -renderS / 2, -renderH * 0.90, renderS, renderH);
        } else {
            ctx.fillStyle = this.cfg.barkDark || '#5d4037';
            ctx.fillRect(-renderS*0.05, -renderH*0.3, renderS*0.1, renderH*0.3);
            ctx.fillStyle = this.cfg.leafDark || '#2e7d32';
            ctx.beginPath(); ctx.arc(0, -renderH*0.6, renderS*0.4, 0, Math.PI*2); ctx.fill();
        }
        ctx.restore();
    }
}

class Sapling {
    constructor(x, y, configName = 'oak') {
        return new Tree(x, y, 25 + Math.random() * 15, configName, true);
    }
}