const dojoWoodMat = new THREE.MeshLambertMaterial({ color: 0x5d4037 });
const dojoWallMat = new THREE.MeshLambertMaterial({ color: 0xf5f5dc }); // Beige claro
const dojoRoofMat = new THREE.MeshLambertMaterial({ color: 0x34495e }); // Gris oscuro (tejas)

class Dojo {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size * 1.5;
        this.type = 'structure';
        this.solid = true; 
        this.collectable = false;
        this.active = true;

        this.mesh = new THREE.Group();
        
        let w = size * 2;
        let h = size;
        let d = size * 1.5;

        // Base de madera
        const base = new THREE.Mesh(new THREE.BoxGeometry(w * 1.1, h * 0.2, d * 1.1), dojoWoodMat);
        base.position.y = h * 0.1;
        this.mesh.add(base);

        // Paredes
        const walls = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), dojoWallMat);
        walls.position.y = h / 2 + (h * 0.2);
        this.mesh.add(walls);

        // Puerta frontal oscura
        const door = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, h * 0.6, d * 1.05), dojoWoodMat);
        door.position.set(0, h * 0.5, 0);
        this.mesh.add(door);

        // Tejado curvado japonés
        const roofGeo = new THREE.ConeGeometry(w * 0.9, h * 0.8, 4);
        const roof = new THREE.Mesh(roofGeo, dojoRoofMat);
        roof.rotation.y = Math.PI / 4;
        roof.position.set(0, h * 1.5, 0);
        roof.scale.set(1, 1, 0.8);
        this.mesh.add(roof);

        this.mesh.position.set(x, 0, y);
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;
        this.mesh.rotation.y = Math.random() * Math.PI;

        scene.add(this.mesh);
    }

    update() {}
}