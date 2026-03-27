// planelite lite/foliageSystem_Entity.js

class Bush {
    constructor(x, y, size, configName = 'bush_normal') {
        this.x = x;
        this.y = y;
        this.size = size || 50;
        this.configName = configName;
        this.type = 'bush';
        // El arbusto bloquea el paso (colisión física)
        this.solid = true;
        this.collectable = false;
        this.active = true;
        this.health = 2; 
        
        this.cfg = FoliageConfigs[this.configName] || FoliageConfigs['bush_normal'];
        this.flipX = Math.random() > 0.5;

        // Forzamos la pre-generación en caché
        getFoliageImage(this.configName, 'bush');

        this.sprite3D = null;
        if (typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            const matKey = 'bushMat_' + this.configName;
            if (!window.Assets3D[matKey]) {
                const canvasTex = getFoliageImage(this.configName, 'bush');
                const tex = new THREE.CanvasTexture(canvasTex);
                window.Assets3D[matKey] = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D[matKey]);
            this.sprite3D.scale.set(this.size * 2, this.size * 2, 1);
            
            let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
            this.sprite3D.position.set(x, terr.elevation + this.size, y);
            scene.add(this.sprite3D);
        }
    }

    update() {
        if (!this.active) {
            if (this.sprite3D && this.sprite3D.parent) scene.remove(this.sprite3D);
            return;
        }
        
        if (this.health <= 0) {
            this.active = false;
            // Soltar palos/bayas al destruirlo
            if (this.cfg.hasBerries) {
                if (player.inventory['berry'] !== undefined) player.inventory['berry'] += 2;
                if (typeof showLootNotification === 'function') showLootNotification('berry', 2);
            }
            if (player.inventory['stick'] !== undefined) player.inventory['stick'] += 1;
            if (typeof updateUI === 'function') updateUI();
        }

        if (this.sprite3D) {
            this.sprite3D.visible = isFirstPerson;
        }
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);

        if (this.flipX) ctx.scale(-1, 1);

        let renderS = this.size * 2.5;

        const img = getFoliageImage(this.configName, 'bush');
        if (img && img.complete) {
            ctx.drawImage(img, -renderS / 2, -renderS * 0.85, renderS, renderS);
        } else {
            ctx.fillStyle = this.cfg.leafDark || '#2e7d32';
            ctx.beginPath(); ctx.arc(0, -renderS*0.4, renderS*0.4, 0, Math.PI*2); ctx.fill();
        }
        
        ctx.restore();
    }
}

class GrassPatch {
    constructor(x, y, size, configName = 'grass_lush') {
        this.x = x;
        this.y = y;
        this.size = size || 60;
        this.configName = configName;
        this.type = 'grass_patch';
        // El césped NO bloquea el paso
        this.solid = false; 
        this.collectable = false;
        this.active = true;
        
        this.cfg = FoliageConfigs[this.configName] || FoliageConfigs['grass_lush'];
        this.flipX = Math.random() > 0.5;

        // Forzamos la pre-generación en caché
        getFoliageImage(this.configName, 'grass');

        this.sprite3D = null;
        if (typeof THREE !== 'undefined') {
            if (!window.Assets3D) window.Assets3D = {};
            const matKey = 'grassMat_' + this.configName;
            if (!window.Assets3D[matKey]) {
                const canvasTex = getFoliageImage(this.configName, 'grass');
                const tex = new THREE.CanvasTexture(canvasTex);
                window.Assets3D[matKey] = new THREE.SpriteMaterial({ map: tex, transparent: true });
            }
            this.sprite3D = new THREE.Sprite(window.Assets3D[matKey]);
            this.sprite3D.scale.set(this.size * 2.5, this.size * 2.5, 1);
            
            let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
            this.sprite3D.position.set(x, terr.elevation + (this.size * 0.8), y);
            scene.add(this.sprite3D);
        }
    }

    update() {
        if (!this.active) {
            if (this.sprite3D && this.sprite3D.parent) scene.remove(this.sprite3D);
            return;
        }
        if (this.sprite3D) {
            this.sprite3D.visible = isFirstPerson;
        }
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);

        if (this.flipX) ctx.scale(-1, 1);

        let renderS = this.size * 3;

        const img = getFoliageImage(this.configName, 'grass');
        if (img && img.complete) {
            ctx.drawImage(img, -renderS / 2, -renderS * 0.85, renderS, renderS);
        }
        
        ctx.restore();
    }
}