// planelite lite/underground_Wall.js

class CaveWall {
    constructor(gx, gy) {
        this.gx = gx; 
        this.gy = gy;
        this.x = gx * 40; 
        this.y = gy * 40;
        this.size = 40;
        this.type = 'rock'; // Para que sea pico-compatible
        this.plane = 'underground';
        this.solid = true; 
        this.active = true;
        this.health = 4;
        
        this.mesh = new THREE.Group();
        
        // 1. Caja base ligeramente más grande (48 en lugar de 40) para garantizar que haya 
        // solapamiento entre los bloques adyacentes y evitar cualquier micro-hueco.
        const wallGeo = new THREE.BoxGeometry(48, 65, 48, 4, 4, 4);
        const posAttr = wallGeo.attributes.position;
        
        // 2. Deformación orgánica matemática (Continua y Suave)
        // Usamos la posición global del vértice para calcular senos y cosenos.
        // Esto evita desgarros en la malla y picos abruptos, creando curvas naturales.
        for (let i = 0; i < posAttr.count; i++) {
            let vx = posAttr.getX(i);
            let vy = posAttr.getY(i);
            let vz = posAttr.getZ(i);
            
            // Calcular la posición global de este vértice específico
            let globalX = this.x + vx;
            let globalY = 30 + vy;
            let globalZ = this.y + vz;
            
            // Fórmulas de ondas suaves entrelazadas
            let noiseX = Math.sin(globalY * 0.12) * Math.cos(globalZ * 0.12) * 5.0;
            let noiseY = Math.sin(globalX * 0.12) * Math.cos(globalZ * 0.12) * 3.0;
            let noiseZ = Math.cos(globalX * 0.12) * Math.sin(globalY * 0.12) * 5.0;
            
            posAttr.setXYZ(i, vx + noiseX, vy + noiseY, vz + noiseZ);
        }
        
        // Recalcular normales para suavizar las sombras y que la luz fluya por las curvas
        wallGeo.computeVertexNormals();

        // Usamos la textura procedural global de roca que está en rock.js
        const mainRock = new THREE.Mesh(wallGeo, rockMat);
        this.mesh.add(mainRock);

        // 3. Generación de incrustaciones minerales más redondeadas
        const numCrystals = Math.floor(Math.random() * 3);
        for(let c = 0; c < numCrystals; c++) {
            // Usamos IcosahedronGeometry con más caras para que no se vea picudo
            const crystalGeo = new THREE.IcosahedronGeometry(7 + Math.random() * 5, 1);
            const crystal = new THREE.Mesh(crystalGeo, rockMat);
            
            crystal.position.set(
                (Math.random() - 0.5) * 35, 
                (Math.random() - 0.5) * 30, 
                (Math.random() - 0.5) * 35
            );
            
            crystal.scale.set(1, 1.2 + Math.random() * 0.6, 1);
            crystal.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            
            this.mesh.add(crystal);
        }

        this.mesh.position.set(this.x, 30, this.y);
        
        // IMPORTANTE: Ya NO rotamos el grupo de forma aleatoria (Math.random).
        // Al mantenerlo alineado al Grid, garantizamos que las ondas matemáticas 
        // de los vértices coincidan milimétricamente con el bloque de al lado.
        
        // Activamos sombras en todo el grupo
        this.mesh.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
        
        scene.add(this.mesh);
    }
    
    update() {
        if (this.plane !== currentPlane) { this.mesh.visible = false; return; }
        this.mesh.visible = true;
        
        if (this.health <= 0) {
            this.active = false;
            if(this.mesh.parent) scene.remove(this.mesh);
            
            caveGrid[`${this.gx},${this.gy}`] = 'cleared';
            
            // Deja piedra al romper la pared y la etiqueta en el mismo plano
            let s1 = new Stone(this.x + (Math.random()-0.5)*15, this.y + (Math.random()-0.5)*15, 8);
            s1.plane = 'underground';
            worldEntities.push(s1);
            
            if (Math.random() > 0.4) {
                let s2 = new Stone(this.x + (Math.random()-0.5)*15, this.y + (Math.random()-0.5)*15, 8);
                s2.plane = 'underground';
                worldEntities.push(s2);
            }
            
            // Genera nuevas paredes contiguas
            if (typeof expandCave === 'function') expandCave(this.gx, this.gy);
        }
    }
}