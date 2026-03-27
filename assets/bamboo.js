// planelite lite/assets/bamboo.js

const stalkMat = new THREE.MeshLambertMaterial({ color: 0x4caf50 }); 
const nodeMat = new THREE.MeshLambertMaterial({ color: 0x2e7d32 });  
const leafMat = new THREE.MeshLambertMaterial({ color: 0x388e3c, side: THREE.DoubleSide }); 

const internodeGeo = new THREE.CylinderGeometry(0.7, 0.75, 1, 6); 
const nodeGeo = new THREE.CylinderGeometry(0.82, 0.82, 0.2, 6); 
const bambooLeafGeo = new THREE.PlaneGeometry(1.8, 6); 
bambooLeafGeo.translate(0, 3, 0); 

class Bamboo {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'tree'; 
        this.solid = true;
        this.collectable = false;
        this.active = true;
        this.health = 2; 

        this.mesh = new THREE.Group();

        const numStalks = 4 + Math.floor(Math.random() * 4);
        
        for (let i = 0; i < numStalks; i++) {
            const stalkGroup = new THREE.Group();
            
            const stalkHeight = size * (1.5 + Math.random() * 1.5);
            const segmentHeight = 3.5 + Math.random() * 1.5; 
            const numSegments = Math.floor(stalkHeight / segmentHeight);
            
            let currentY = 0;
            
            for (let s = 0; s < numSegments; s++) {
                const internode = new THREE.Mesh(internodeGeo, stalkMat);
                internode.scale.set(1, segmentHeight, 1);
                internode.position.y = currentY + (segmentHeight / 2);
                internode.castShadow = true;
                internode.receiveShadow = true;
                stalkGroup.add(internode);
                
                currentY += segmentHeight;
                
                const node = new THREE.Mesh(nodeGeo, nodeMat);
                node.position.y = currentY;
                node.castShadow = true;
                stalkGroup.add(node);
                
                if (s > numSegments / 2.5) {
                    const numLeaves = 1 + Math.floor(Math.random() * 3);
                    for(let l = 0; l < numLeaves; l++) {
                        const leaf = new THREE.Mesh(bambooLeafGeo, leafMat);
                        leaf.position.y = currentY;
                        
                        leaf.rotation.y = Math.random() * Math.PI * 2;
                        leaf.rotation.x = (Math.PI / 2.5) + Math.random() * 0.5;
                        
                        const lScale = 0.5 + Math.random() * 0.7;
                        leaf.scale.set(lScale, lScale, lScale);
                        
                        leaf.castShadow = true;
                        stalkGroup.add(leaf);
                    }
                }
                
                stalkGroup.rotation.z += (Math.random() - 0.5) * 0.04;
                stalkGroup.rotation.x += (Math.random() - 0.5) * 0.04;
            }

            stalkGroup.position.set(
                (Math.random() - 0.5) * size * 0.9,
                0,
                (Math.random() - 0.5) * size * 0.9
            );
            
            stalkGroup.rotation.z += (Math.random() - 0.5) * 0.15;
            stalkGroup.rotation.x += (Math.random() - 0.5) * 0.15;
            
            this.mesh.add(stalkGroup);
        }

        const globalScale = 0.85 + Math.random() * 0.3;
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

        ctx.fillStyle = '#4caf50';
        ctx.strokeStyle = '#2e7d32';
        ctx.lineWidth = 2;

        let randOffset = (this.x + this.y) % 100;

        for(let i = 0; i < 5; i++) {
            let bx = (Math.sin(randOffset + i * 2.5) * s * 0.4); 
            let bh = s * (1.5 + Math.sin(randOffset + i * 1.5) * 0.4);
            
            ctx.fillRect(bx - s*0.03, -bh, s*0.06, bh);
            
            for(let y = 0; y < bh; y += s*0.25) {
                // Nudos
                ctx.beginPath();
                ctx.moveTo(bx - s*0.04, -y);
                ctx.lineTo(bx + s*0.04, -y);
                ctx.stroke();
                
                // Hojas
                if (y > bh * 0.4) {
                    ctx.fillStyle = '#388e3c';
                    ctx.beginPath();
                    let leafSide = (i + Math.floor(y)) % 2 === 0 ? 1 : -1;
                    ctx.ellipse(bx + (leafSide * s*0.08), -y, Math.max(2, s*0.1), Math.max(1, s*0.03), leafSide * Math.PI/4, 0, Math.PI*2);
                    ctx.fill();
                    ctx.fillStyle = '#4caf50'; 
                }
            }
        }
        ctx.restore();
    }
}