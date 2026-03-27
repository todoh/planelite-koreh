// planelite lite/cave.js

// Material de madera rústica para la mina, usando el mismo de la escalera
const ladderWoodMat = new THREE.MeshLambertMaterial({color: 0x5d4037});

class CaveEntrance {
    constructor(x, y) {
        this.x = x; 
        this.y = y; 
        this.size = 60; // Radio del objeto para colisiones y lógica
        this.type = 'structure'; 
        this.plane = 'surface';
        // DEBE ser false. Si es true, el motor crea un cubo invisible que rodea todo
        // y chocarás antes de poder entrar a la parte oscura de la cueva.
        this.solid = false; 
        this.active = true;
        
        this.mesh = new THREE.Group();
        
        // --- Modelo de TIMBRADO DE MINA DE MADERA (Estructura de soporte) ---
        // Basado en el apuntalamiento de madera rústica de la imagen de referencia
        const timberGeo = new THREE.BoxGeometry(10, 60, 10); // Postes y vigas gruesas
        const braceGeo = new THREE.BoxGeometry(8, 25, 8); // Refuerzos (tornapuntas)

        // Poste Izquierdo
        const poleL = new THREE.Mesh(timberGeo, ladderWoodMat);
        poleL.position.set(-25, 30, 0);
        poleL.castShadow = true;
        this.mesh.add(poleL);
        
        // Poste Derecho
        const poleR = new THREE.Mesh(timberGeo, ladderWoodMat);
        poleR.position.set(25, 30, 0);
        poleR.castShadow = true;
        this.mesh.add(poleR);
        
        // Viga Superior (Capitel)
        const beamT = new THREE.Mesh(timberGeo, ladderWoodMat);
        beamT.scale.set(1, 0.2, 1); // Hacerla más plana horizontalmente
        beamT.rotation.z = Math.PI / 2;
        beamT.position.set(0, 60, 0);
        beamT.castShadow = true;
        this.mesh.add(beamT);

        // Tornapunta Izquierda (Refuerzo inclinado)
        const braceL = new THREE.Mesh(braceGeo, ladderWoodMat);
        braceL.position.set(-18, 52, 0);
        braceL.rotation.z = Math.PI / 4;
        braceL.castShadow = true;
        this.mesh.add(braceL);

        // Tornapunta Derecha (Refuerzo inclinado)
        const braceR = new THREE.Mesh(braceGeo, ladderWoodMat);
        braceR.position.set(18, 52, 0);
        braceR.rotation.z = -Math.PI / 4;
        braceR.castShadow = true;
        this.mesh.add(braceR);

        // --- CONSTRUCCIÓN DE LA LADERA DE LA COLINA (Detrás de la madera) ---
        // Usamos Dodecaedros limpios y escalados para formar la ladera detrás de la madera
        const baseGeo = new THREE.DodecahedronGeometry(1, 1);
        
        const createRock = (sx, sy, sz, px, py, pz) => {
            const mesh = new THREE.Mesh(baseGeo, rockMat); // Usa rockMat global
            mesh.scale.set(sx, sy, sz);
            mesh.position.set(px, py, pz);
            mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            return mesh;
        };

        // Pared trasera de la ladera (Cierra el fondo y forma la colina detrás de la madera)
        this.mesh.add(createRock(50, 60, 30, 0, 30, -25));
        
        // Laderas laterales (Para que la estructura de madera se integre en la colina)
        this.mesh.add(createRock(30, 40, 25, -45, 20, -10));
        this.mesh.add(createRock(30, 40, 25, 45, 20, -10));

        // Escombros de piedra y madera en el suelo de la entrada para realismo
        this.mesh.add(createRock(15, 8, 15, -35, 4, 15));
        this.mesh.add(createRock(12, 6, 12, 30, 3, 20));
        
        // --- EL ABISMO (Efecto óptico de profundidad) ---
        // Reducido y ajustado para encajar *dentro* del marco de madera
        const holeMat = new THREE.MeshBasicMaterial({color: 0x000000, side: THREE.DoubleSide, depthWrite: false});
        
        // Medio cilindro negro para hacer el túnel oscuro
        const holeGeo = new THREE.CylinderGeometry(18, 18, 40, 16, 1, true, 0, Math.PI);
        const hole = new THREE.Mesh(holeGeo, holeMat);
        hole.rotation.x = -Math.PI / 2;
        hole.rotation.z = Math.PI; 
        hole.position.set(0, 20, -12); // Más atrás para que la madera esté delante
        this.mesh.add(hole);

        // Rampa oscura descendente
        const rampGeo = new THREE.PlaneGeometry(36, 45); // Más estrecha
        const ramp = new THREE.Mesh(rampGeo, holeMat);
        ramp.rotation.x = -Math.PI / 2 + 0.2; 
        ramp.position.set(0, 2, 8);
        this.mesh.add(ramp);

        // Posicionamiento en el mundo real
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.set(x, terr.elevation, y);
        
        // Rotación aleatoria para que cada mina apunte a un lado
        this.mesh.rotation.y = Math.random() * Math.PI * 2;
        
        scene.add(this.mesh);
    }
    
    update() {
        if (this.plane !== currentPlane) { this.mesh.visible = false; return; }
        this.mesh.visible = true;
        
        // Entrar a la cueva al caminar hacia el centro oscuro
        if (planeCooldown <= 0) {
            let dx = player.x - this.x;
            let dy = player.y - this.y;
            let dist = Math.hypot(dx, dy);
            
            // Radio de teletransporte ligeramente reducido (35) para mayor precisión al entrar por la madera
            if (dist < 35) {
                switchPlane('underground', this.x, this.y);
            }
        }
    }
}

class CaveExit {
    constructor(x, y) {
        this.x = x; 
        this.y = y; 
        this.size = 35;
        this.type = 'structure'; 
        this.plane = 'underground';
        this.solid = false; 
        this.active = true;
        
        this.mesh = new THREE.Group();
        
        // --- Modelo de Escalera de Madera hacia la superficie ---
        const poleGeo = new THREE.CylinderGeometry(1.5, 1.5, 60, 8);
        
        // Poste izquierdo
        const poleL = new THREE.Mesh(poleGeo, ladderWoodMat);
        poleL.position.set(-8, 30, 0);
        poleL.castShadow = true;
        this.mesh.add(poleL);
        
        // Poste derecho
        const poleR = new THREE.Mesh(poleGeo, ladderWoodMat);
        poleR.position.set(8, 30, 0);
        poleR.castShadow = true;
        this.mesh.add(poleR);
        
        // Peldaños horizontales
        const stepGeo = new THREE.CylinderGeometry(1, 1, 16, 6);
        for(let i = 0; i < 7; i++) {
            const step = new THREE.Mesh(stepGeo, ladderWoodMat);
            step.rotation.z = Math.PI / 2;
            step.position.set(0, 8 + (i * 8), 0);
            step.castShadow = true;
            this.mesh.add(step);
        }
        
        // Halo de luz celestial en el techo indicando la salida
        const lightHaloMat = new THREE.MeshBasicMaterial({color: 0xffffee, transparent: true, opacity: 0.8});
        const lightHalo = new THREE.Mesh(new THREE.PlaneGeometry(25, 25), lightHaloMat);
        lightHalo.rotation.x = Math.PI / 2;
        lightHalo.position.set(0, 59, 0);
        this.mesh.add(lightHalo);

        // Luz puntual de guía
        const exitLight = new THREE.PointLight(0xffddaa, 1.5, 200);
        exitLight.position.set(0, 45, 5);
        this.mesh.add(exitLight);
        
        this.mesh.position.set(x, 0, y);
        scene.add(this.mesh);
    }
    
    update() {
        if (this.plane !== currentPlane) { this.mesh.visible = false; return; }
        this.mesh.visible = true;
        
        // Salir a la superficie al acercarse a la escalera
        if (planeCooldown <= 0 && Math.hypot(player.x - this.x, player.y - this.y) < 45) {
            switchPlane('surface', this.x, this.y);
        }
    }
}