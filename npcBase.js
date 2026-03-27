// planelite lite/npcBase.js

class NPCBase {
    constructor(x, y, role, gender, savedVisuals = null) {
        this.x = x;
        this.y = y;
        this.size = 20; // Hitbox lógico
        this.type = 'npc';
        this.role = role; 
        this.gender = gender || (Math.random() > 0.5 ? 'man' : 'woman');
        this.solid = true;
        this.collectable = false;
        this.active = true;
        
        // --- SISTEMA DE INVENTARIO Y EQUIPAMIENTO ---
        this.inventory = { berry: 0, mushroom: 0, meat: 0, stick: 0, stoneItem: 0, wood: 0 };
        this.equipment = { weapon: null };
        this.targetEntity = null;
        this.attackTimer = 0;     
        this.attackAnim = 0;
        
        // --- VISUALES ALEATORIOS (ADN DEL NPC) ---
        if (savedVisuals) {
            this.visuals = savedVisuals;
        } else {
            const skinColors = ['#f5cba7', '#e0ac69', '#8d5524', '#c68642', '#ffdbac'];
            const hairColors = ['#2c1e16', '#d35400', '#4e342e', '#271709', '#f1c40f', '#95a5a6', '#ffffff'];
            
            this.visuals = {
                skin: skinColors[Math.floor(Math.random() * skinColors.length)],
                hair: hairColors[Math.floor(Math.random() * hairColors.length)],
                shirt: `hsl(${Math.random() * 360}, 40%, 30%)`,
                pants: `hsl(${Math.random() * 360}, 30%, 20%)`,
                shoes: '#1a1a1a',
                hairStyle: Math.floor(Math.random() * 3), // 0: Calvo/Rapado, 1: Corto, 2: Largo
                hasCape: Math.random() > 0.85,
                capeColor: `hsl(${Math.random() * 360}, 70%, 40%)`,
                hasBackpack: Math.random() > 0.7
            };
        }

        this.scanTimer = Math.floor(Math.random() * 45);
        this.nearestEnemyCache = null; 
        
        this.mind = new NPCMind();
        this.schedule = new NPCSchedule(this.role);
        
        this.speed = 1.0 + (this.mind.energy * 0.005); 
        this.targetX = x;
        this.targetY = y;
        this.moveTimer = 0;
        this.idleTimer = Math.random() * 100;
        
        this.currentState = 'WANDER'; 
        this.friendship = (this.mind.friendliness - 50) / 2; 
        this.facing = 'down';
        this.isMoving = false;
        
        this.mesh = new THREE.Group();
        this.mesh.scale.set(1.2, 1.2, 1.2);
        
        this.legR = null; this.legL = null;
        this.armR = null; this.armL = null;
    }

    update() {
        if (!this.active) {
            if (this.mesh.parent) scene.remove(this.mesh);
            return;
        }

        let timeOfDay = typeof dayTime !== 'undefined' ? dayTime : 0.5;
        this.schedule.getCurrentState(timeOfDay);

        let distToPlayer = Math.hypot(player.x - this.x, player.y - this.y);
        if (distToPlayer < 3500) {
            this.executeBehaviors();
        } else {
            this.simulateOfflineWork();
        }

        // Actualizar dirección 2D basada en la rotación del mesh 3D
        let rot = this.mesh.rotation.y;
        while(rot < 0) rot += Math.PI * 2;
        rot = rot % (Math.PI * 2);

        if (rot < Math.PI * 0.25 || rot > Math.PI * 1.75) this.facing = 'down';
        else if (rot >= Math.PI * 0.25 && rot < Math.PI * 0.75) this.facing = 'right';
        else if (rot >= Math.PI * 0.75 && rot < Math.PI * 1.25) this.facing = 'up';
        else this.facing = 'left';

        if (this.attackTimer > 0) {
            let progress = 1 - (this.attackTimer / 40);
            this.attackAnim = Math.sin(progress * Math.PI);
        } else {
            this.attackAnim = 0;
        }

        let terrCurr = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        this.mesh.position.set(this.x, terrCurr.elevation, this.y);
    }

    interact() {
        if (typeof startConversation === 'function') {
            startConversation(this);
        }
    }
}