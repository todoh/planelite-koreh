// planelite lite/assets/plantedWheat.js

class PlantedWheat {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.type = 'tree'; // Tratado como planta interactuable
        this.isHarvestable = false;
        this.active = true;
        this.solid = false; // El trigo no bloquea el paso
        this.size = 40;
        
        this.z = typeof getTerrainData === 'function' ? getTerrainData(x, y).elevation : 0;
        
        this.sprite3D = new THREE.Group();
        this.sprite3D.position.set(this.x, this.z, -this.y); 
        
        this.stage = 0; 
        this.age = 0;
        // Tiempos de crecimiento rápido
        this.growthTimes = [20, 40]; 
        
        this.buildStage();
        
        if (typeof scene !== 'undefined') {
            scene.add(this.sprite3D);
        }
    }
    
    clearMesh() {
        while(this.sprite3D.children.length > 0){ 
            this.sprite3D.remove(this.sprite3D.children[0]); 
        }
    }

    buildStage() {
        this.clearMesh();
        const heights = [3, 8, 15];
        const colors = [0x558b2f, 0x7cb342, 0xf1c40f];
        const geo = new THREE.CylinderGeometry(1, 1, heights[this.stage], 4);
        const mat = new THREE.MeshLambertMaterial({ color: colors[this.stage] });
        
        for(let i=0; i<3; i++) {
            const stalk = new THREE.Mesh(geo, mat);
            stalk.position.set((Math.random()-0.5)*4, heights[this.stage]/2, (Math.random()-0.5)*4);
            stalk.rotation.set((Math.random()-0.5)*0.2, 0, (Math.random()-0.5)*0.2);
            this.sprite3D.add(stalk);
        }
    }
    
    update() {
        if (this.stage < 2) {
            this.age += 0.02; 
            
            if (this.stage === 0 && this.age > this.growthTimes[0]) {
                this.stage = 1;
                this.buildStage();
            } else if (this.stage === 1 && this.age > this.growthTimes[1]) {
                this.stage = 2;
                this.isHarvestable = true;
                this.buildStage();
            }
        }
    }
    
    interact() {
        if (this.isHarvestable) {
            if (!player.inventory['wheat']) player.inventory['wheat'] = 0;
            if (!player.inventory['seed_wheat']) player.inventory['seed_wheat'] = 0;
            
            const yieldAmount = 2 + Math.floor(Math.random() * 2); // 2-3 trigo
            const seedsAmount = 1 + Math.floor(Math.random() * 2); // 1-2 semillas
            
            player.inventory['wheat'] += yieldAmount; 
            player.inventory['seed_wheat'] += seedsAmount;
            
            if (typeof showLootNotification === 'function') {
                showLootNotification('wheat', yieldAmount);
                setTimeout(() => showLootNotification('seed_wheat', seedsAmount), 200);
            }
            
            this.active = false; // Se destruye al recolectar
            if (this.sprite3D.parent) scene.remove(this.sprite3D);
            
            if (typeof updateUI === 'function') updateUI();
        }
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (!this.cachedCanvas || this.cachedStage !== this.stage) {
            this.cachedCanvas = document.createElement('canvas');
            this.cachedCanvas.width = 100;
            this.cachedCanvas.height = 100;
            
            // Abriendo la función del canvas
            const cCtx = this.cachedCanvas.getContext('2d');
            cCtx.translate(50, 90); 

            if (this.stage === 0) {
                cCtx.fillStyle = '#558b2f';
                cCtx.fillRect(-1, -12, 2, 12);
                cCtx.beginPath(); cCtx.ellipse(3, -6, 3, 1.5, Math.PI/4, 0, Math.PI*2); cCtx.fill();
                cCtx.beginPath(); cCtx.ellipse(-3, -8, 3, 1.5, -Math.PI/4, 0, Math.PI*2); cCtx.fill();
            } else if (this.stage === 1) {
                cCtx.fillStyle = '#7cb342';
                cCtx.fillRect(-2, -30, 4, 30);
                cCtx.fillRect(-8, -25, 2, 25);
                cCtx.fillRect(6, -20, 2, 20);
                
                const drawLeaf = (x, y, r) => {
                    cCtx.beginPath(); cCtx.ellipse(x, y, 6, 2, r, 0, Math.PI*2); cCtx.fill();
                };
                drawLeaf(5, -15, Math.PI/4); drawLeaf(-5, -20, -Math.PI/4);
                drawLeaf(11, -10, Math.PI/3); drawLeaf(-11, -12, -Math.PI/3);
            } else {
                cCtx.fillStyle = '#d4ac0d';
                cCtx.fillRect(-2, -45, 4, 45);
                cCtx.fillRect(-10, -35, 3, 35);
                cCtx.fillRect(6, -38, 3, 38);
                
                cCtx.fillStyle = '#f1c40f';
                const drawEar = (x, y) => {
                    for(let i=0; i<6; i++) {
                        cCtx.beginPath(); cCtx.ellipse(x+4, y - i*5, 3, 1.5, Math.PI/4, 0, Math.PI*2); cCtx.fill();
                        cCtx.beginPath(); cCtx.ellipse(x-4, y+2 - i*5, 3, 1.5, -Math.PI/4, 0, Math.PI*2); cCtx.fill();
                    }
                    cCtx.beginPath(); cCtx.ellipse(x, y - 30, 2, 5, 0, 0, Math.PI*2); cCtx.fill();
                };
                drawEar(0, -10);
                drawEar(-8.5, -5);
                drawEar(7.5, -8);
            }
            this.cachedStage = this.stage;
        }
        
        ctx.drawImage(this.cachedCanvas, -50, -90);
        ctx.restore();
    }
}