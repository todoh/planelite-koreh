class Bicycle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 35; // Aumentado el hitbox por el nuevo tamaño
        this.type = 'bicycle';
        this.solid = true; 
        this.collectable = false;
        this.active = true;

        this.mesh = new THREE.Group();

        // Materiales mejorados para el modelo detallado
        const frameMatBike = new THREE.MeshLambertMaterial({color: 0x008080}); // Color azul verdoso elegante
        const blackMatBike = new THREE.MeshLambertMaterial({color: 0x111111}); 
        const metalMatBike = new THREE.MeshLambertMaterial({color: 0xbdc3c7}); 
        const leatherMatBike = new THREE.MeshLambertMaterial({color: 0x8b5a2b}); // Cuero para asiento y puños

        // --- RUEDAS Y RADIOS ---
        const wheelRadius = 4;
        const tireTube = 0.4;
        const wheelGeo = new THREE.TorusGeometry(wheelRadius, tireTube, 12, 24);
        const rimGeo = new THREE.TorusGeometry(wheelRadius - 0.4, 0.15, 8, 24);
        
        const createWheel = () => {
            const wheelGroup = new THREE.Group();
            const tire = new THREE.Mesh(wheelGeo, blackMatBike);
            const rim = new THREE.Mesh(rimGeo, metalMatBike);
            wheelGroup.add(tire);
            wheelGroup.add(rim);
            
            // Radios de la rueda
            const spokeGeo = new THREE.CylinderGeometry(0.02, 0.02, wheelRadius * 2, 4);
            for(let i=0; i<8; i++) {
                const spoke = new THREE.Mesh(spokeGeo, metalMatBike);
                spoke.rotation.z = (Math.PI / 8) * i;
                wheelGroup.add(spoke);
            }
            
            const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.5), metalMatBike);
            axis.rotation.x = Math.PI / 2;
            wheelGroup.add(axis);
            
            tire.castShadow = true;
            wheelGroup.rotation.y = Math.PI / 2;
            return wheelGroup;
        };

        const wheelF = createWheel();
        wheelF.position.set(0, wheelRadius + tireTube, 9);
        
        const wheelB = createWheel();
        wheelB.position.set(0, wheelRadius + tireTube, -7);

        // --- CUADRO DETALLADO (FRAME) ---
        const frameGroup = new THREE.Group();
        
        // Posición base del pedalier
        const bbZ = -1;
        const bbY = wheelRadius + tireTube + 1;
        
        const seatTube = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 10), frameMatBike);
        seatTube.position.set(0, bbY + 4, bbZ - 1.5);
        seatTube.rotation.x = -Math.PI / 10;
        frameGroup.add(seatTube);

        const downTube = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 11), frameMatBike);
        downTube.position.set(0, bbY + 3.5, bbZ + 3.5);
        downTube.rotation.x = Math.PI / 4;
        frameGroup.add(downTube);

        const topTube = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 9.5), frameMatBike);
        topTube.position.set(0, bbY + 8.5, bbZ + 2.5);
        topTube.rotation.x = Math.PI / 16;
        frameGroup.add(topTube);

        const headTube = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 3), frameMatBike);
        headTube.position.set(0, bbY + 8, bbZ + 7.5);
        headTube.rotation.x = Math.PI / 8;
        frameGroup.add(headTube);

        const chainStayL = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 6.5), frameMatBike);
        chainStayL.position.set(0.6, bbY, bbZ - 3);
        chainStayL.rotation.y = -0.1;
        frameGroup.add(chainStayL);
        const chainStayR = chainStayL.clone();
        chainStayR.position.set(-0.6, bbY, bbZ - 3);
        chainStayR.rotation.y = 0.1;
        frameGroup.add(chainStayR);

        const seatStayL = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 8), frameMatBike);
        seatStayL.position.set(0.6, bbY + 4, bbZ - 4.5);
        seatStayL.rotation.x = -Math.PI / 4;
        frameGroup.add(seatStayL);
        const seatStayR = seatStayL.clone();
        seatStayR.position.set(-0.6, bbY + 4, bbZ - 4.5);
        frameGroup.add(seatStayR);

        const forkL = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.15, 6), frameMatBike);
        forkL.position.set(0.7, bbY + 4, bbZ + 9);
        forkL.rotation.x = Math.PI / 8;
        frameGroup.add(forkL);
        const forkR = forkL.clone();
        forkR.position.set(-0.7, bbY + 4, bbZ + 9);
        frameGroup.add(forkR);

        // --- TRANSMISIÓN Y PEDALES ---
        const drivetrain = new THREE.Group();
        const chainring = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.2, 16), metalMatBike);
        chainring.position.set(0.5, bbY, bbZ);
        chainring.rotation.z = Math.PI / 2;
        drivetrain.add(chainring);

        const crankL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.5, 0.3), metalMatBike);
        crankL.position.set(0.8, bbY - 1, bbZ);
        drivetrain.add(crankL);
        const pedalL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 0.8), blackMatBike);
        pedalL.position.set(1.4, bbY - 2, bbZ);
        drivetrain.add(pedalL);

        const crankR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.5, 0.3), metalMatBike);
        crankR.position.set(-0.8, bbY + 1, bbZ);
        drivetrain.add(crankR);
        const pedalR = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 0.8), blackMatBike);
        pedalR.position.set(-1.4, bbY + 2, bbZ);
        drivetrain.add(pedalR);

        const cassette = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.4, 12), metalMatBike);
        cassette.position.set(0.4, wheelRadius + tireTube, -7);
        cassette.rotation.z = Math.PI / 2;
        drivetrain.add(cassette);

        // --- MANILLAR Y SILLÍN ---
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2), metalMatBike);
        stem.position.set(0, bbY + 9.5, bbZ + 8);
        stem.rotation.x = Math.PI / 8;
        frameGroup.add(stem);

        const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 6), blackMatBike);
        handleBar.position.set(0, bbY + 10, bbZ + 8.5);
        handleBar.rotation.z = Math.PI / 2;
        frameGroup.add(handleBar);
        
        const gripL = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.5), leatherMatBike);
        gripL.position.set(2.5, bbY + 10, bbZ + 8.5);
        gripL.rotation.z = Math.PI / 2;
        frameGroup.add(gripL);
        const gripR = gripL.clone();
        gripR.position.set(-2.5, bbY + 10, bbZ + 8.5);
        frameGroup.add(gripR);

        const seatPost = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3), metalMatBike);
        seatPost.position.set(0, bbY + 9, bbZ - 2.8);
        seatPost.rotation.x = -Math.PI / 10;
        frameGroup.add(seatPost);

        const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.8, 3.5), leatherMatBike);
        seat.position.set(0, bbY + 10.5, bbZ - 3.5);
        const seatNose = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 2), leatherMatBike);
        seatNose.rotation.x = Math.PI / 2;
        seatNose.position.set(0, bbY + 10.5, bbZ - 2);
        frameGroup.add(seatNose);
        frameGroup.add(seat);

        // Añadir todo al grupo principal
        this.mesh.add(wheelF);
        this.mesh.add(wheelB);
        this.mesh.add(frameGroup);
        this.mesh.add(drivetrain);

        // GRAN AUMENTO DE ESCALA
        this.mesh.scale.set(2.2, 2.2, 2.2);

        this.mesh.position.set(x, 0, y);
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;
        this.mesh.rotation.y = Math.random() * Math.PI * 2;

        scene.add(this.mesh);
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
        }
    }
}