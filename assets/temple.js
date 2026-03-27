class Temple {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5;
        this.type = 'structure';
        this.solid = true; 
        this.collectable = false;
        this.active = true;

        this.mesh = new THREE.Group();
        
        let w = size;
        
        // Base de piedra
        const baseGeo = new THREE.BoxGeometry(w * 1.2, w * 0.2, w * 1.2);
        const base = new THREE.Mesh(baseGeo, new THREE.MeshLambertMaterial({color: 0x95a5a6}));
        base.position.y = w * 0.1;
        this.mesh.add(base);

        // Pagoda de 3 niveles
        for(let i = 0; i < 3; i++) {
            let scaleLevel = 1 - (i * 0.2); // Se hace más pequeño arriba
            let levelHeight = w * 0.8;
            let currentY = (w * 0.2) + (i * levelHeight) + (levelHeight / 2);

            // Paredes (Rojas)
            const walls = new THREE.Mesh(new THREE.BoxGeometry(w * scaleLevel, levelHeight, w * scaleLevel), toriiRedMat);
            walls.position.y = currentY;
            this.mesh.add(walls);

            // Tejado curvo (Tejas oscuras)
            const roof = new THREE.Mesh(new THREE.ConeGeometry(w * scaleLevel * 1.1, levelHeight * 0.6, 4), dojoRoofMat);
            roof.rotation.y = Math.PI / 4;
            roof.position.y = currentY + (levelHeight / 2) + (levelHeight * 0.3);
            this.mesh.add(roof);
        }

        this.mesh.position.set(x, 0, y);
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;
        this.mesh.rotation.y = Math.random() * Math.PI;

        scene.add(this.mesh);
    }

    update() {}
}