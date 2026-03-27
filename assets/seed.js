// planelite lite/seed.js

const seedMat = new THREE.MeshLambertMaterial({ color: 0x8b5a2b });
const seedGeo = new THREE.SphereGeometry(1.2, 8, 8); 

class Seed {
    constructor(x, y, configName = 'apple') {
        this.x = x;
        this.y = y;
        this.size = 10;
        this.configName = configName;
        // Ahora el tipo en el inventario es específico (ej: seed_pear, seed_lemon)
        this.type = 'seed_' + configName;
        this.solid = false;
        this.collectable = true;
        this.active = true;

        this.mesh = new THREE.Mesh(seedGeo, seedMat);
        this.mesh.scale.set(1, 0.5, 0.7); // Forma achatada de semilla
        
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.set(x, terr.elevation + 2, y);
        this.mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        this.mesh.castShadow = true;

        scene.add(this.mesh);
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
            return;
        }
        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        if (dist < (player.size/2 + this.size)) {
            this.active = false;
            if (player.inventory[this.type] !== undefined) {
                player.inventory[this.type]++;
            } else {
                player.inventory[this.type] = 1;
            }
            if (typeof updateUI === 'function') updateUI();
        }
    }
}