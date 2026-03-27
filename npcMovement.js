// planelite lite/npcMovement.js

NPCBase.prototype.buildMesh = function(torsoMesh, headMesh, armRMesh, armLMesh, legRMesh, legLMesh) {
    this.mesh.add(torsoMesh);
    headMesh.position.set(0, 14, 0);
    torsoMesh.add(headMesh);
    this.armR = armRMesh; this.armL = armLMesh;
    torsoMesh.add(this.armR); torsoMesh.add(this.armL);
    this.legR = legRMesh; this.legL = legLMesh;
    torsoMesh.add(this.legR); torsoMesh.add(this.legL);
    this.mesh.position.set(this.x, 0, this.y);
    scene.add(this.mesh);
};

NPCBase.prototype.moveTo = function(tx, ty, stopDist, callback) {
    let dx = tx - this.x; let dy = ty - this.y;
    let dist = Math.hypot(dx, dy);
    if (dist > stopDist) {
        this.isMoving = true;
        let moveX = (dx / dist) * this.speed;
        let moveY = (dy / dist) * this.speed;
        let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x + moveX, this.y + moveY) : { elevation: 0 };
        if (terr.elevation >= 0) {
            this.x += moveX; this.y += moveY;
            const targetRot = -Math.atan2(moveY, moveX) + Math.PI/2;
            let diff = targetRot - this.mesh.rotation.y;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            this.mesh.rotation.y += diff * 0.15;
            this.moveTimer += 0.15 * this.speed;
            this.animateWalking();
        } else this.targetEntity = null;
    } else {
        this.stopAnimation();
        if (callback) callback();
    }
};

NPCBase.prototype.animateWalking = function() {
    if (this.legR) {
        this.legR.rotation.x = Math.sin(this.moveTimer) * 0.6;
        this.legL.rotation.x = -Math.sin(this.moveTimer) * 0.6;
        this.armL.rotation.x = Math.sin(this.moveTimer) * 0.3;
        if (this.currentState !== 'FIGHT' && this.currentState !== 'GATHER') {
            this.armR.rotation.x = -Math.sin(this.moveTimer) * 0.3; 
        }
    }
};

NPCBase.prototype.stopAnimation = function() {
    if (this.legR) {
        this.legR.rotation.x += (0 - this.legR.rotation.x) * 0.2;
        this.legL.rotation.x += (0 - this.legL.rotation.x) * 0.2;
        this.armL.rotation.x += (0 - this.armL.rotation.x) * 0.2;
        if (this.attackTimer <= 0) this.armR.rotation.x += (0 - this.armR.rotation.x) * 0.2;
    }
};