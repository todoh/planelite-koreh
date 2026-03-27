// planelite lite/assets/plantedCannabis.js

class PlantedCannabis {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.type = 'tree'; // Tratado como planta interactuable
        this.isHarvestable = false;
        this.active = true;
        this.solid = false; 
        this.size = 40;
        
        this.z = typeof getTerrainData === 'function' ? getTerrainData(x, y).elevation : 0;
        
        this.sprite3D = new THREE.Group();
        this.sprite3D.position.set(this.x, this.z, -this.y); 
        
        this.stage = 0; 
        this.age = 0;
        // Tiempos de crecimiento
        this.growthTimes = [25, 50]; 
        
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
        const heights = [4, 10, 20];
        const colors = [0x81c784, 0x4caf50, 0x2e7d32];
        const geo = new THREE.CylinderGeometry(1.5, 1.5, heights[this.stage], 5);
        const mat = new THREE.MeshLambertMaterial({ color: colors[this.stage] });
        
        for(let i=0; i < (this.stage === 0 ? 1 : 3); i++) {
            const stalk = new THREE.Mesh(geo, mat);
            stalk.position.set((Math.random()-0.5)*5, heights[this.stage]/2, (Math.random()-0.5)*5);
            stalk.rotation.set((Math.random()-0.5)*0.3, Math.random()*Math.PI, (Math.random()-0.5)*0.3);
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
            if (!player.inventory['cannabis']) player.inventory['cannabis'] = 0;
            if (!player.inventory['seed_cannabis']) player.inventory['seed_cannabis'] = 0;
            
            const yieldAmount = 2 + Math.floor(Math.random() * 3); // 2-4 cogollos
            const seedsAmount = 1 + Math.floor(Math.random() * 2); // 1-2 semillas
            
            player.inventory['cannabis'] += yieldAmount; 
            player.inventory['seed_cannabis'] += seedsAmount;
            
            if (typeof showLootNotification === 'function') {
                showLootNotification('cannabis', yieldAmount);
                setTimeout(() => showLootNotification('seed_cannabis', seedsAmount), 200);
            }
            
            this.active = false; 
            if (this.sprite3D.parent) scene.remove(this.sprite3D);
            
            if (typeof updateUI === 'function') updateUI();
        }
    }

    draw(ctx) {
        if (!this.active) return;
        
        // Abriendo la función del canvas
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (!this.cachedCanvas || this.cachedStage !== this.stage) {
            this.cachedCanvas = document.createElement('canvas');
            this.cachedCanvas.width = 100;
            this.cachedCanvas.height = 100;
            
            const cCtx = this.cachedCanvas.getContext('2d');
            cCtx.translate(50, 90); 

            if (this.stage === 0) {
                cCtx.fillStyle = '#81c784';
                cCtx.fillRect(-1.5, -15, 3, 15);
                cCtx.beginPath(); cCtx.ellipse(4, -8, 4, 2, Math.PI/4, 0, Math.PI*2); cCtx.fill();
                cCtx.beginPath(); cCtx.ellipse(-4, -10, 4, 2, -Math.PI/4, 0, Math.PI*2); cCtx.fill();
            } else if (this.stage === 1) {
                cCtx.fillStyle = '#4caf50';
                cCtx.fillRect(-2, -35, 4, 35);
                
                const drawLeaf = (x, y, r, size) => {
                    cCtx.save();
                    cCtx.translate(x, y);
                    cCtx.rotate(r);
                    cCtx.beginPath();
                    cCtx.moveTo(0, 0); cCtx.lineTo(size/2, -size); cCtx.lineTo(0, -size*1.5); cCtx.lineTo(-size/2, -size); cCtx.closePath();
                    cCtx.fill();
                    cCtx.restore();
                };
                drawLeaf(0, -15, Math.PI/3, 8); drawLeaf(0, -15, -Math.PI/3, 8);
                drawLeaf(0, -25, Math.PI/4, 10); drawLeaf(0, -25, -Math.PI/4, 10);
            } else {
                cCtx.fillStyle = '#2e7d32';
                cCtx.fillRect(-3, -50, 6, 50);
                cCtx.fillRect(-12, -40, 4, 40);
                cCtx.fillRect(8, -45, 4, 45);
                
                const drawLeaf = (x, y, r, size) => {
                    cCtx.save();
                    cCtx.translate(x, y);
                    cCtx.rotate(r);
                    cCtx.fillStyle = '#4caf50';
                    cCtx.beginPath(); cCtx.moveTo(0, 0); cCtx.lineTo(size/3, -size*0.8); cCtx.lineTo(0, -size*1.5); cCtx.lineTo(-size/3, -size*0.8); cCtx.closePath(); cCtx.fill();
                    cCtx.fillStyle = '#2e7d32';
                    cCtx.beginPath(); cCtx.moveTo(0, 0); cCtx.lineTo(size/2, -size*0.6); cCtx.lineTo(size*0.8, -size*1.2); cCtx.lineTo(size*0.3, -size*0.5); cCtx.closePath(); cCtx.fill();
                    cCtx.beginPath(); cCtx.moveTo(0, 0); cCtx.lineTo(-size/2, -size*0.6); cCtx.lineTo(-size*0.8, -size*1.2); cCtx.lineTo(-size*0.3, -size*0.5); cCtx.closePath(); cCtx.fill();
                    
                    // Cogollos
                    cCtx.fillStyle = '#aed581';
                    cCtx.beginPath(); cCtx.arc(0, -size*0.5, size*0.3, 0, Math.PI*2); cCtx.fill();
                    cCtx.fillStyle = '#f57f17'; // Pelitos
                    cCtx.fillRect(-size*0.2, -size*0.7, 1, size*0.3);
                    cCtx.fillRect(size*0.1, -size*0.8, 1, size*0.4);
                    
                    cCtx.restore();
                };
                drawLeaf(0, -10, Math.PI/2, 12);
                drawLeaf(0, -20, -Math.PI/2, 14);
                drawLeaf(0, -35, Math.PI/4, 16);
                drawLeaf(0, -30, -Math.PI/4, 16);
                drawLeaf(-10, -15, -Math.PI/3, 12);
                drawLeaf(10, -25, Math.PI/3, 14);
                drawLeaf(0, -50, 0, 18);
            }
            this.cachedStage = this.stage;
        }
        
        ctx.drawImage(this.cachedCanvas, -50, -90);
        ctx.restore();
    }
}