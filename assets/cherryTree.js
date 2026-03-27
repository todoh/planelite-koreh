// planelite lite/cherryTree.js

const petalMat = new THREE.MeshBasicMaterial({ 
    color: 0xffc0cb, 
    transparent: true, 
    opacity: 0.8, 
    side: THREE.DoubleSide 
});
const petalGeo = new THREE.PlaneGeometry(0.8, 0.8);

class CherryTree {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'tree';
        this.solid = true;
        this.collectable = false;
        this.active = true;
        this.health = 3; 

        this.configName = 'cherry';
        
        // CORRECCIÓN: Se reemplaza createTreeInstance por un grupo vacío de THREE 
        // para contener los pétalos tridimensionales sin generar error de referencia.
        this.mesh = new THREE.Group();
        
        this.petals = []; 

        const trunkHeight = size * 2.3; 

        const numPetals = 15 + Math.floor(Math.random() * 10);
        for (let p = 0; p < numPetals; p++) {
            const petal = new THREE.Mesh(petalGeo, petalMat);
            this.resetPetal(petal, trunkHeight);
            this.mesh.add(petal);
            this.petals.push(petal);
        }

        this.mesh.position.set(x, 0, y);
        
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;

        if (typeof scene !== 'undefined' && scene.add) {
            scene.add(this.mesh);
        }
    }

    resetPetal(petal, trunkHeight) {
        const range = this.size * 2.5;
        petal.position.set(
            (Math.random() - 0.5) * range,
            trunkHeight * (0.5 + Math.random() * 0.7),
            (Math.random() - 0.5) * range
        );
        petal.userData = {
            speedY: 0.2 + Math.random() * 0.3,
            speedX: (Math.random() - 0.5) * 0.2,
            rotSpeed: Math.random() * 0.05
        };
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent && typeof scene !== 'undefined') scene.remove(this.mesh);
            return;
        }

        const time = Date.now() * 0.001;
        this.petals.forEach(petal => {
            petal.position.y -= petal.userData.speedY;
            petal.position.x += Math.sin(time + petal.position.y) * 0.1 + petal.userData.speedX;
            petal.rotation.x += petal.userData.rotSpeed;
            petal.rotation.y += petal.userData.rotSpeed;

            if (petal.position.y < 0) {
                this.resetPetal(petal, this.size * 2.3);
            }
        });
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        let s = this.size;
        let h = s * 1.375;

        // Tronco
        ctx.fillStyle = '#4e342e';
        ctx.fillRect(-s*0.06, -h*0.3, s*0.12, h*0.3);
        
        // Ramas
        ctx.lineWidth = s * 0.04;
        ctx.strokeStyle = '#4e342e';
        ctx.beginPath(); ctx.moveTo(0, -h*0.2); ctx.lineTo(-s*0.2, -h*0.35); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -h*0.25); ctx.lineTo(s*0.2, -h*0.4); ctx.stroke();

        // Copa (Nubes rosas)
        ctx.fillStyle = '#ffb7c5'; 
        ctx.beginPath(); ctx.arc(0, -h*0.6, s*0.45, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(s*0.3, -h*0.45, s*0.35, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(-s*0.3, -h*0.45, s*0.35, 0, Math.PI*2); ctx.fill();
        
        ctx.fillStyle = '#ff9eb5';
        ctx.beginPath(); ctx.arc(0, -h*0.5, s*0.3, 0, Math.PI*2); ctx.fill();

        // Pétalos cayendo representados en 2D mapeando posiciones
        ctx.fillStyle = '#ffc0cb';
        this.petals.forEach(p => {
            let pX = (p.position.x / (s * 2.5)) * s; 
            let pY = - (p.position.y / (s * 2.3)) * h; 
            
            ctx.beginPath();
            ctx.ellipse(pX, pY, Math.max(2, s*0.03), Math.max(1, s*0.015), p.rotation.z, 0, Math.PI*2);
            ctx.fill();
        });

        ctx.restore();
    }
}