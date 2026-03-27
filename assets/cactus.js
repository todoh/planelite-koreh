// planelite lite/assets/cactus.js

const cactusCanvas = document.createElement('canvas');
cactusCanvas.width = 256;
cactusCanvas.height = 256;
const cactusCtx = cactusCanvas.getContext('2d');

cactusCtx.fillStyle = '#2e8b57';
cactusCtx.fillRect(0, 0, 256, 256);

for (let x = 0; x < 256; x += 32) {
    cactusCtx.fillStyle = '#1b5e20';
    cactusCtx.fillRect(x, 0, 8, 256);
    
    cactusCtx.fillStyle = '#3cb371';
    cactusCtx.fillRect(x + 8, 0, 4, 256);

    for (let y = 0; y < 256; y += 24) {
        cactusCtx.fillStyle = '#d7ccc8';
        cactusCtx.beginPath();
        cactusCtx.arc(x + 4, y + (Math.random() * 8), 3, 0, Math.PI * 2);
        cactusCtx.fill();
        
        cactusCtx.fillStyle = '#ffffe0';
        cactusCtx.fillRect(x + 3, y - 2 + (Math.random() * 8), 1, 5);
    }
}

const cactusTex = new THREE.CanvasTexture(cactusCanvas);
cactusTex.wrapS = THREE.RepeatWrapping;
cactusTex.wrapT = THREE.RepeatWrapping;
cactusTex.repeat.set(1, 2); 

const cactusMat = new THREE.MeshLambertMaterial({ map: cactusTex, color: 0xeeeeee });

const cactusGeoMain = new THREE.CylinderGeometry(0.8, 1, 1, 12);
const cactusGeoArm = new THREE.CylinderGeometry(0.75, 0.85, 1, 12);
const topGeo = new THREE.SphereGeometry(0.8, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
const topArmGeo = new THREE.SphereGeometry(0.75, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);

class Cactus {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'cactus';
        this.solid = true;
        this.collectable = false;
        this.active = true;
        this.health = 3; 

        this.mesh = new THREE.Group();

        const trunkHeight = size * (1.8 + Math.random() * 0.5);
        const trunkRadius = size * 0.35;
        
        const trunk = new THREE.Mesh(cactusGeoMain, cactusMat);
        trunk.scale.set(trunkRadius, trunkHeight, trunkRadius);
        trunk.position.y = trunkHeight / 2;
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        this.mesh.add(trunk);

        const trunkTop = new THREE.Mesh(topGeo, cactusMat);
        trunkTop.scale.set(trunkRadius, trunkRadius, trunkRadius);
        trunkTop.position.y = trunkHeight;
        trunkTop.castShadow = true;
        this.mesh.add(trunkTop);

        const arm1Group = new THREE.Group();
        const arm1 = new THREE.Mesh(cactusGeoArm, cactusMat);
        arm1.scale.set(trunkRadius * 0.8, trunkHeight * 0.4, trunkRadius * 0.8);
        arm1.position.set(trunkRadius * 1.5, 0, 0);
        arm1.castShadow = true;
        
        const arm1Top = new THREE.Mesh(topArmGeo, cactusMat);
        arm1Top.scale.set(trunkRadius * 0.8, trunkRadius * 0.8, trunkRadius * 0.8);
        arm1Top.position.set(trunkRadius * 1.5, trunkHeight * 0.2, 0);
        arm1Top.castShadow = true;

        const conn1 = new THREE.Mesh(cactusGeoArm, cactusMat);
        conn1.scale.set(trunkRadius * 1.5, trunkRadius * 0.7, trunkRadius * 0.7);
        conn1.position.set(trunkRadius * 0.75, -trunkHeight * 0.2, 0);
        conn1.rotation.z = Math.PI / 2;
        conn1.castShadow = true;

        arm1Group.add(arm1);
        arm1Group.add(arm1Top);
        arm1Group.add(conn1);
        arm1Group.position.set(0, trunkHeight * (0.5 + Math.random() * 0.2), 0);
        this.mesh.add(arm1Group);

        if (Math.random() > 0.3) {
            const arm2Group = new THREE.Group();
            const arm2 = new THREE.Mesh(cactusGeoArm, cactusMat);
            arm2.scale.set(trunkRadius * 0.7, trunkHeight * 0.35, trunkRadius * 0.7);
            arm2.position.set(-trunkRadius * 1.4, 0, 0);
            arm2.castShadow = true;
            
            const arm2Top = new THREE.Mesh(topArmGeo, cactusMat);
            arm2Top.scale.set(trunkRadius * 0.7, trunkRadius * 0.7, trunkRadius * 0.7);
            arm2Top.position.set(-trunkRadius * 1.4, trunkHeight * 0.175, 0);
            arm2Top.castShadow = true;

            const conn2 = new THREE.Mesh(cactusGeoArm, cactusMat);
            conn2.scale.set(trunkRadius * 1.4, trunkRadius * 0.6, trunkRadius * 0.6);
            conn2.position.set(-trunkRadius * 0.7, -trunkHeight * 0.175, 0);
            conn2.rotation.z = Math.PI / 2;
            conn2.castShadow = true;

            arm2Group.add(arm2);
            arm2Group.add(arm2Top);
            arm2Group.add(conn2);
            arm2Group.position.set(0, trunkHeight * (0.3 + Math.random() * 0.2), 0);
            this.mesh.add(arm2Group);
        }

        this.mesh.rotation.y = Math.random() * Math.PI * 2;
        const globalScale = 0.9 + Math.random() * 0.2;
        this.mesh.scale.set(globalScale, globalScale, globalScale);

        this.mesh.position.set(x, 0, y);
        if (typeof scene !== 'undefined' && scene.add) {
            scene.add(this.mesh);
        }
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent && typeof scene !== 'undefined') scene.remove(this.mesh);
        }
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        let s = this.size;

        ctx.fillStyle = '#2e8b57';
        // Tronco central
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(-s*0.15, -s*0.8, s*0.3, s*0.8, s*0.1);
        else ctx.fillRect(-s*0.15, -s*0.8, s*0.3, s*0.8);
        ctx.fill();

        // Brazo derecho
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(s*0.1, -s*0.5, s*0.2, s*0.1, s*0.05);
            ctx.roundRect(s*0.2, -s*0.65, s*0.1, s*0.2, s*0.05);
        } else {
            ctx.fillRect(s*0.1, -s*0.5, s*0.2, s*0.1);
            ctx.fillRect(s*0.2, -s*0.65, s*0.1, s*0.2);
        }
        ctx.fill();

        // Brazo izquierdo
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(-s*0.3, -s*0.4, s*0.2, s*0.1, s*0.05);
            ctx.roundRect(-s*0.3, -s*0.55, s*0.1, s*0.2, s*0.05);
        } else {
            ctx.fillRect(-s*0.3, -s*0.4, s*0.2, s*0.1);
            ctx.fillRect(-s*0.3, -s*0.55, s*0.1, s*0.2);
        }
        ctx.fill();

        // Detalles (espinas y estrías)
        ctx.strokeStyle = '#1b5e20';
        ctx.lineWidth = Math.max(1, s*0.03);
        ctx.beginPath(); ctx.moveTo(-s*0.05, -s*0.75); ctx.lineTo(-s*0.05, -s*0.05); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(s*0.05, -s*0.75); ctx.lineTo(s*0.05, -s*0.05); ctx.stroke();

        ctx.fillStyle = '#ffffe0';
        for(let i=0; i<4; i++) {
            ctx.fillRect(-s*0.15, -s*(0.2 + i*0.15), 3, 1);
            ctx.fillRect(s*0.15, -s*(0.25 + i*0.15), 3, 1);
            ctx.fillRect(-s*0.3, -s*(0.45 + i*0.05), 1, 3);
            ctx.fillRect(s*0.3, -s*(0.55 + i*0.05), 1, 3);
        }

        ctx.restore();
    }
}