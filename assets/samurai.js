class Samurai {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 20;
        this.type = 'npc';
        this.isSamurai = true; // Flag especial para los diálogos
        this.solid = true;
        this.collectable = false;
        this.active = true;
        
        this.gender = 'man'; 
        this.friendship = 0;
        this.memory = { timesTalked: 0 };
        this.speed = 1.0;
        this.targetX = x;
        this.targetY = y;
        this.moveTimer = 0;
        this.idleTimer = Math.random() * 100;

        this.mesh = new THREE.Group();
        this.mesh.scale.set(1.2, 1.2, 1.2);

        const skinM = new THREE.MeshLambertMaterial({ color: 0xd7ccc8 });
        const armorM = new THREE.MeshLambertMaterial({ color: 0x8e44ad }); // Armadura morada/roja
        const goldM = new THREE.MeshLambertMaterial({ color: 0xf1c40f }); // Detalles dorados

        // Torso
        const torso = new THREE.Mesh(new THREE.BoxGeometry(16, 16, 9), armorM);
        torso.position.y = 22;
        torso.castShadow = true;
        this.mesh.add(torso);

        // Cabeza
        const head = new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), skinM);
        head.position.set(0, 14, 0);
        head.castShadow = true;
        torso.add(head);
        
        // Casco Samurái
        const helmet = new THREE.Mesh(new THREE.ConeGeometry(9, 6, 4), armorM);
        helmet.rotation.y = Math.PI / 4;
        helmet.position.set(0, 20, 0);
        torso.add(helmet);
        const horns = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 2), goldM);
        horns.position.set(0, 18, 5);
        torso.add(horns);

        // Brazos
        const armR = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), armorM);
        armR.position.set(10, -2, 0);
        armR.castShadow = true;
        torso.add(armR);

        const armL = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), armorM);
        armL.position.set(-10, -2, 0);
        armL.castShadow = true;
        torso.add(armL);
        
        // Katana en la espalda
        const katana = new THREE.Mesh(new THREE.BoxGeometry(1, 22, 2), new THREE.MeshLambertMaterial({color: 0x95a5a6}));
        katana.position.set(0, 0, -5);
        katana.rotation.z = Math.PI / 4;
        torso.add(katana);

        // Piernas
        this.legR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), armorM);
        this.legR.position.set(4, -13.5, 0);
        this.legR.castShadow = true;
        torso.add(this.legR);

        this.legL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), armorM);
        this.legL.position.set(-4, -13.5, 0);
        this.legL.castShadow = true;
        torso.add(this.legL);

        this.mesh.position.set(x, 0, y);
        scene.add(this.mesh);
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
            return;
        }

        // Lógica de deambular por la zona
        if (this.idleTimer > 0) {
            this.idleTimer--;
            if (this.idleTimer <= 0) {
                this.targetX = this.x + (Math.random() - 0.5) * 200; // Patrullan más cerca
                this.targetY = this.y + (Math.random() - 0.5) * 200;
            }
        } else {
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);

            if (dist > this.speed) {
                let moveX = (dx / dist) * this.speed;
                let moveY = (dy / dist) * this.speed;
                let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x + moveX, this.y + moveY) : { elevation: 0 };
                
                if (terr.elevation >= 0) {
                    this.x += moveX;
                    this.y += moveY;
                    
                    const targetRot = -Math.atan2(moveY, moveX) + Math.PI/2;
                    let diff = targetRot - this.mesh.rotation.y;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    this.mesh.rotation.y += diff * 0.1;

                    this.moveTimer += 0.15;
                    this.legR.rotation.x = Math.sin(this.moveTimer) * 0.6;
                    this.legL.rotation.x = -Math.sin(this.moveTimer) * 0.6;
                } else {
                    this.idleTimer = 80; 
                }
            } else {
                this.idleTimer = 150 + Math.random() * 200;
                this.legR.rotation.x = 0;
                this.legL.rotation.x = 0;
            }
        }

        let terrCurr = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        this.mesh.position.set(this.x, terrCurr.elevation, this.y);
    }
}