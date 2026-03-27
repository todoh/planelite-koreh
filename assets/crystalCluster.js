// planelite lite/crystalCluster.js

const crystalMat1 = new THREE.MeshStandardMaterial({
    color: 0x9b59b6, // Amatista
    emissive: 0x2c3e50,
    roughness: 0.1,
    metalness: 0.8,
    transparent: true,
    opacity: 0.85
});

const crystalMat2 = new THREE.MeshStandardMaterial({
    color: 0x3498db, // Zafiro
    emissive: 0x1abc9c,
    roughness: 0.1,
    metalness: 0.8,
    transparent: true,
    opacity: 0.85
});

class CrystalCluster {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 2.5; // Tamaño del área de colisión
        this.type = 'structure';
        this.solid = true; // El conjunto bloquea el paso
        this.collectable = false;
        this.active = true;

        this.mesh = new THREE.Group();

        const numCrystals = 6 + Math.floor(Math.random() * 4);
        
        for(let i = 0; i < numCrystals; i++) {
            const radius = (size * 0.3) + Math.random() * (size * 0.4);
            const height = (size * 1.5) + Math.random() * (size * 2);
            const segments = 5 + Math.floor(Math.random() * 3); // 5 a 7 caras por cristal

            // Geometría en punta típica de un cuarzo/cristal
            const geo = new THREE.CylinderGeometry(0, radius, height, segments);
            const mat = Math.random() > 0.4 ? crystalMat1 : crystalMat2;
            const crystal = new THREE.Mesh(geo, mat);

            // Posicionamiento radial (formando un círculo cerrado)
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * (size * 0.8);
            
            crystal.position.set(Math.cos(angle) * dist, height / 2, Math.sin(angle) * dist);

            // Inclinación hacia el exterior
            crystal.rotation.x = Math.sin(angle) * (0.1 + Math.random() * 0.3);
            crystal.rotation.z = -Math.cos(angle) * (0.1 + Math.random() * 0.3);
            crystal.rotation.y = Math.random() * Math.PI;

            crystal.castShadow = true;
            crystal.receiveShadow = true;

            this.mesh.add(crystal);
        }

        // Luz mágica interna iluminando la zona de la aldea
        const pointLight = new THREE.PointLight(0x9b59b6, 2, size * 5);
        pointLight.position.set(0, size, 0);
        this.mesh.add(pointLight);

        this.mesh.position.set(x, 0, y);
        
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;

        scene.add(this.mesh);
        
        // Offset de tiempo para la animación de levitación
        this.timeOffset = Math.random() * 100;
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
            return;
        }
        
        // Animación de levitación suave (como si emitiera energía)
        let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation + Math.sin(Date.now() * 0.002 + this.timeOffset) * 2;
    }
}