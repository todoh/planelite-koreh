// planelite lite/npcBehaviors.js

NPCBase.prototype.simulateOfflineWork = function() {
    if (Math.random() < 0.001) {
        if (this.equipment.weapon === 'pickaxe' && this.inventory.stoneItem < 100) this.inventory.stoneItem++;
        else if (this.equipment.weapon === 'axe' && this.inventory.wood < 100) this.inventory.wood++;
        else if (this.inventory.berry < 100 && this.inventory.meat < 100) {
            if (Math.random() > 0.5) this.inventory.berry++;
            else this.inventory.meat++;
        }
    }
};

NPCBase.prototype.getInventoryTotal = function() {
    let total = 0;
    for (let key in this.inventory) total += this.inventory[key];
    return total;
};

NPCBase.prototype.executeBehaviors = function() {
    if (this.attackTimer > 0) this.attackTimer--;
    this.scanTimer--;
    let shouldScan = this.scanTimer <= 0;

    this.isMoving = false;

    if (shouldScan) this.nearestEnemyCache = this.findNearestEnemy(400);

    let nearestEnemy = this.nearestEnemyCache;
    if (nearestEnemy) {
        this.currentState = 'FIGHT';
        this.targetEntity = nearestEnemy;
    } else if (this.currentState === 'FIGHT') {
        this.currentState = 'WANDER';
        this.targetEntity = null;
    }

    if (this.currentState === 'FIGHT') {
        this.doFightLogic();
        if (shouldScan) this.scanTimer = 30 + Math.floor(Math.random() * 20);
        return;
    }

    if (shouldScan && this.currentState !== 'DEPOSIT' && this.getInventoryTotal() >= 3) {
        let megaChest = this.findNearestMegaChest(1500);
        if (megaChest) {
            this.currentState = 'DEPOSIT';
            this.targetEntity = megaChest;
        }
    }

    if (this.currentState === 'DEPOSIT') {
        this.doDepositLogic();
        if (shouldScan) this.scanTimer = 30 + Math.floor(Math.random() * 20);
        return;
    }

    if (!this.targetEntity || !this.targetEntity.active) {
        this.targetEntity = null;
        if (shouldScan) this.findWorkTarget();
    }

    if (this.targetEntity) this.doGatherLogic();
    else this.executeWanderBehavior();

    if (shouldScan) {
        this.tryBuildStructure();
        this.scanTimer = 30 + Math.floor(Math.random() * 30);
    }
};

NPCBase.prototype.findNearestEnemy = function(radius) {
    let nearest = null; let minDist = radius;
    for (let i = 0; i < worldEntities.length; i++) {
        let ent = worldEntities[i];
        if (!ent.active || ent.type !== 'enemy' || ent.constructor.name === 'Rabbit') continue;
        let dist = Math.hypot(this.x - ent.x, this.y - ent.y);
        if (dist < minDist) { minDist = dist; nearest = ent; }
    }
    return nearest;
};

NPCBase.prototype.findNearestMegaChest = function(radius) {
    let nearest = null; let minDist = radius;
    for (let i = 0; i < worldEntities.length; i++) {
        let ent = worldEntities[i];
        if (ent.type === 'megaChest' && ent.active) {
            let dist = Math.hypot(this.x - ent.x, this.y - ent.y);
            if (dist < minDist) { minDist = dist; nearest = ent; }
        }
    }
    return nearest;
};

NPCBase.prototype.findWorkTarget = function() {
    let validTypes = []; let validClasses = [];
    if (this.equipment.weapon === 'pickaxe') validTypes = ['rock'];
    else if (this.equipment.weapon === 'axe') validTypes = ['tree'];
    else validClasses = ['Rabbit', 'Berry', 'Mushroom'];
    if (validTypes.length === 0 && validClasses.length === 0) return;
    let nearest = null; let minDist = 1200; 
    for (let i = 0; i < worldEntities.length; i++) {
        let ent = worldEntities[i];
        if (!ent.active || (ent.targetedBy && ent.targetedBy !== this)) continue;
        if (validTypes.includes(ent.type) || validClasses.includes(ent.constructor.name)) {
            let dist = Math.hypot(this.x - ent.x, this.y - ent.y);
            if (dist < minDist) { minDist = dist; nearest = ent; }
        }
    }
    if (nearest) { this.targetEntity = nearest; nearest.targetedBy = this; this.currentState = 'MOVE_TO_TARGET'; }
};

NPCBase.prototype.doFightLogic = function() {
    if (!this.targetEntity || !this.targetEntity.active) { this.targetEntity = null; this.currentState = 'WANDER'; return; }
    this.moveTo(this.targetEntity.x, this.targetEntity.y, 40, () => {
        if (this.attackTimer <= 0) {
            this.attackTimer = 30; 
            this.targetEntity.health -= (this.equipment.weapon ? 2 : 1);
            if (this.armR) this.armR.rotation.x = -Math.PI / 2;
            if (this.targetEntity.health <= 0) { this.targetEntity = null; this.currentState = 'WANDER'; }
        }
    });
    if (this.attackTimer > 0 && this.attackTimer < 25 && this.armR) this.armR.rotation.x += (0 - this.armR.rotation.x) * 0.1;
};

NPCBase.prototype.doDepositLogic = function() {
    if (!this.targetEntity || !this.targetEntity.active || this.targetEntity.type !== 'megaChest') {
        this.targetEntity = null; this.currentState = 'WANDER'; return;
    }
    this.moveTo(this.targetEntity.x, this.targetEntity.y, 60, () => {
        for (let item in this.inventory) {
            if (this.inventory[item] > 0) {
                if (this.targetEntity.inventory[item] !== undefined) this.targetEntity.inventory[item] += this.inventory[item];
                else this.targetEntity.inventory[item] = this.inventory[item];
                this.inventory[item] = 0;
            }
        }
        if (typeof broadcastChestUpdate === 'function') {
            broadcastChestUpdate(worldEntities.indexOf(this.targetEntity), this.targetEntity);
        }
        this.targetEntity = null; this.currentState = 'WANDER';
    });
};

NPCBase.prototype.doGatherLogic = function() {
    if (!this.targetEntity || !this.targetEntity.active) { this.targetEntity = null; this.currentState = 'WANDER'; return; }
    let stopDist = (this.targetEntity.type === 'tree' || this.targetEntity.type === 'cactus') ? 60 : 45;
    this.moveTo(this.targetEntity.x, this.targetEntity.y, stopDist, () => {
        if (this.targetEntity.collectable) {
            this.inventory[this.targetEntity.type] = (this.inventory[this.targetEntity.type] || 0) + 1;
            this.targetEntity.active = false; this.targetEntity = null; return;
        }
        if (this.attackTimer <= 0) {
            this.attackTimer = 40; 
            if (this.armR) this.armR.rotation.x = -Math.PI / 2;
            if (this.targetEntity.constructor.name === 'Rabbit') {
                this.targetEntity.health -= 1; if (this.targetEntity.health <= 0) { this.inventory.meat += 1; this.targetEntity = null; }
            } else if (this.targetEntity.type === 'tree' && this.equipment.weapon === 'axe') {
                this.targetEntity.health -= 1;
                if (this.targetEntity.health <= 0) {
                    this.inventory.wood += 2;
                    if (this.targetEntity.configName && TreeConfigs[this.targetEntity.configName]?.hasFruits) this.inventory.berry += 1;
                    let tx = this.targetEntity.x, ty = this.targetEntity.y, tConfig = this.targetEntity.configName;
                    this.targetEntity.active = false; this.targetEntity = null;
                    if (Math.random() < 0.3 && typeof Sapling !== 'undefined') {
                        if (!isMultiplayerActive || isHost) {
                            if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('Sapling', tx, ty, {configName: tConfig});
                            else worldEntities.push(new Sapling(tx, ty, tConfig));
                        }
                    }
                }
            } else if (this.targetEntity.type === 'rock' && this.equipment.weapon === 'pickaxe') {
                this.targetEntity.health -= 1;
                if (this.targetEntity.health <= 0) { this.inventory.stoneItem += 3; this.targetEntity.active = false; this.targetEntity = null; }
            } else { this.targetEntity.targetedBy = null; this.targetEntity = null; }
        }
    });
    if (this.attackTimer > 0 && this.attackTimer < 35 && this.armR) this.armR.rotation.x += (0 - this.armR.rotation.x) * 0.1;
};

NPCBase.prototype.tryBuildStructure = function() {
    if (this.inventory.wood >= 5 && this.inventory.stoneItem >= 5) {
        let bx = this.x + (Math.random() - 0.5) * 100; let by = this.y + (Math.random() - 0.5) * 100;
        if (typeof getTerrainData === 'function' && getTerrainData(bx, by).elevation >= 0 && !checkCollision(bx - 10, by - 10, 20)) {
            this.inventory.wood -= 5; this.inventory.stoneItem -= 5;
            if (typeof Chest !== 'undefined') {
                if (!isMultiplayerActive || isHost) {
                    if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('Chest', bx, by, {size: 20});
                    else worldEntities.push(new Chest(bx, by, 20));
                }
            }
        }
    }
};

NPCBase.prototype.executeWanderBehavior = function() {
    if (this.idleTimer > 0) {
        this.idleTimer--;
        if (this.idleTimer <= 0) {
            this.targetX = this.x + (Math.random() - 0.5) * 300;
            this.targetY = this.y + (Math.random() - 0.5) * 300;
        }
        this.stopAnimation();
    } else this.moveTo(this.targetX, this.targetY, this.speed, () => this.idleTimer = 150 + Math.random() * 200);
};