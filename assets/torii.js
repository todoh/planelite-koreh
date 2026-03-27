const toriiRedMat = new THREE.MeshLambertMaterial({ color: 0xc0392b });
const toriiBlackMat = new THREE.MeshLambertMaterial({ color: 0x111111 });

class Torii {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'structure';
        this.solid = false; 
        this.collectable = false;
        this.active = true;

        this.mesh = new THREE.Group();
        
        let width = size * 2;
        let height = size * 1.5;
        let thickness = size * 0.15;

        // Pilares verticales
        const pillarGeo = new THREE.CylinderGeometry(thickness, thickness, height, 8);
        const p1 = new THREE.Mesh(pillarGeo, toriiRedMat);
        p1.position.set(-width/2, height/2, 0);
        p1.castShadow = true;
        this.mesh.add(p1);

        const p2 = new THREE.Mesh(pillarGeo, toriiRedMat);
        p2.position.set(width/2, height/2, 0);
        p2.castShadow = true;
        this.mesh.add(p2);
        
        // Bases negras
        const baseGeo = new THREE.CylinderGeometry(thickness*1.2, thickness*1.2, thickness*2, 8);
        const b1 = new THREE.Mesh(baseGeo, toriiBlackMat);
        b1.position.set(-width/2, thickness, 0);
        this.mesh.add(b1);
        const b2 = new THREE.Mesh(baseGeo, toriiBlackMat);
        b2.position.set(width/2, thickness, 0);
        this.mesh.add(b2);

        // Barra superior gruesa curvada ligeramente
        const topBarGeo = new THREE.BoxGeometry(width * 1.4, thickness * 1.2, thickness * 1.2);
        const topBar = new THREE.Mesh(topBarGeo, toriiRedMat);
        topBar.position.set(0, height, 0);
        this.mesh.add(topBar);
        
        // Barra inferior recta
        const lowerBarGeo = new THREE.BoxGeometry(width * 1.2, thickness * 0.8, thickness * 0.8);
        const lowerBar = new THREE.Mesh(lowerBarGeo, toriiRedMat);
        lowerBar.position.set(0, height * 0.8, 0);
        this.mesh.add(lowerBar);

        this.mesh.position.set(x, 0, y);
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;
        
        this.mesh.rotation.y = Math.random() * Math.PI; // Orientación
        scene.add(this.mesh);
    }

    update() {}
}