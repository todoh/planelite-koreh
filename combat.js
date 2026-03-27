// planelite lite/combat.js

window.isRightMouseDown = false;

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !isPaused) {
        if (typeof placementMode !== 'undefined' && placementMode) return;
        if (player.isMounted) return; 
        
        e.preventDefault();
        triggerAttack();
    }
});

document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
}, { passive: false });

window.addEventListener('mousedown', (e) => {
    if (e.button === 2 && !isPaused) {
        if (typeof placementMode !== 'undefined' && placementMode) return;
        
        if (e.target.closest('#inventoryBar') || e.target.closest('#healthOverlay') || e.target.closest('#dialogueOverlay')) {
            return;
        }

        if (player.isMounted) {
            player.isMounted = false;
            let spawnX = player.x + 35; 
            let spawnY = player.y;
            
            let offsets = [
                {x: 35, y: 0}, {x: -35, y: 0}, {x: 0, y: 35}, {x: 0, y: -35},
                {x: 25, y: 25}, {x: -25, y: -25}, {x: 25, y: -25}, {x: -25, y: 25}
            ];
            
            for (let offset of offsets) {
                let testX = player.x + offset.x;
                let testY = player.y + offset.y;
                let terr = typeof getTerrainData === 'function' ? getTerrainData(testX, testY) : { elevation: 0 };
                
                if (!checkCollision(testX - 10, testY - 10, 20) && terr.elevation >= 0) {
                    spawnX = testX;
                    spawnY = testY;
                    break;
                }
            }
            
            if (typeof spawnEntityNetworked === 'function') {
                spawnEntityNetworked('Bicycle', spawnX, spawnY);
            } else {
                worldEntities.push(new Bicycle(spawnX, spawnY));
            }
            return;
        }

        const rect = canvas.getBoundingClientRect();
        
        let intersect = null;
        if (typeof getIntersectPosition === 'function') {
            intersect = getIntersectPosition(e.clientX - rect.left, e.clientY - rect.top);
        } else if (typeof getWorldPosition === 'function') {
            let wp = getWorldPosition(e.clientX, e.clientY);
            intersect = { x: wp.x, z: wp.y }; 
        }
        
        let clickedBike = null;
        if (intersect) {
            const currentP = typeof currentPlane !== 'undefined' ? currentPlane : 'surface';
            for (let i = 0; i < worldEntities.length; i++) {
                let ent = worldEntities[i];
                const entPlane = ent.plane || 'surface';
                
                if (entPlane === currentP && ent.type === 'bicycle' && ent.active) {
                    let distToClick = Math.hypot(ent.x - intersect.x, ent.y - intersect.z);
                    let distToPlayer = Math.hypot(ent.x - player.x, ent.y - player.y);
                    
                    if (distToClick < 60 && distToPlayer < 100) {
                        clickedBike = ent;
                        break;
                    }
                }
            }
        }

        if (clickedBike) {
            clickedBike.active = false; 
            player.isMounted = true;    
            return;
        }

        window.isRightMouseDown = true;
        triggerAttack();
    }
});

window.addEventListener('mouseup', (e) => {
    if (e.button === 2) {
        window.isRightMouseDown = false;
    }
});

function triggerAttack() {
    if (player.attackTimer > 0) return; 

    player.attackTimer = 20; 
    
    // --- REPRODUCIR SONIDO DE CORTE DE AIRE ---
    if (typeof AudioSystem !== 'undefined') {
        const variant = Math.floor(Math.random() * 3) + 1; // Variantes del 1 al 3
        const randomVol = 0.4 + (Math.random() * 0.1); 
        const randomPitch = 0.9 + (Math.random() * 0.2);
        AudioSystem.playGlobalSound(`swing_${variant}`, false, randomVol, randomPitch);
    }
    
    const rect = canvas.getBoundingClientRect();
    let intersect = null;

    if (typeof getIntersectPosition === 'function') {
        intersect = getIntersectPosition(screenMousePos.x + rect.left, screenMousePos.y + rect.top);
    } else if (typeof getWorldPosition === 'function') {
        let wp = getWorldPosition(screenMousePos.x + rect.left, screenMousePos.y + rect.top);
        intersect = { x: wp.x, z: wp.y };
    }
    
    if (intersect) {
        let dx = intersect.x - player.x;
        let dy = intersect.z - player.y; 
        let dist = Math.hypot(dx, dy);
        
        if (dist === 0) { dx = 1; dy = 0; dist = 1; } 
        player.attackDir = { x: dx/dist, y: dy/dist };
    } else {
        player.attackDir = { x: 0, y: -1 }; 
    }

    const attackRange = 55; 
    const hitX = player.x + player.attackDir.x * attackRange;
    const hitY = player.y + player.attackDir.y * attackRange;
    const currentP = typeof currentPlane !== 'undefined' ? currentPlane : 'surface';

    for (let i = 0; i < worldEntities.length; i++) {
        let ent = worldEntities[i];
        if (!ent.active) continue;

        // Ignorar entidades de otros planos para el combate
        const entPlane = ent.plane || 'surface';
        if (entPlane !== currentP) continue;

        if (ent.type === 'tree' || ent.type === 'rock' || ent.type === 'cactus' || ent.type === 'enemy') {
            let distToEnt = Math.hypot(ent.x - hitX, ent.y - hitY);

            if (distToEnt < (ent.size * 0.8) + 20) {
                
                let damage = 1; 
                if (ent.type === 'tree' || ent.type === 'cactus') {
                    if (player.equipment && player.equipment.weapon === 'axe') damage = 3;
                } else if (ent.type === 'rock') {
                    if (player.equipment && player.equipment.weapon === 'pickaxe') damage = 3;
                } else if (ent.type === 'enemy') {
                    if (player.equipment && (player.equipment.weapon === 'axe' || player.equipment.weapon === 'pickaxe')) damage = 2;
                }

                ent.health -= damage;
                
                if (typeof broadcastDamage === 'function') {
                    broadcastDamage(i, ent.health);
                }

                if (ent.health <= 0) {
                    ent.active = false;
                    if (ent.remove) ent.remove();

                    if (ent.type === 'tree') {
                        if (typeof spawnEntityNetworked === 'function') {
                            spawnEntityNetworked('Wood', ent.x - 15, ent.y - 10, {size: 15});
                            spawnEntityNetworked('Wood', ent.x + 15, ent.y + 10, {size: 15});
                            if (Math.random() > 0.5) spawnEntityNetworked('Stick', ent.x, ent.y + 15, {size: 12});
                        } else {
                            worldEntities.push(new Wood(ent.x - 15, ent.y - 10, 15));
                            worldEntities.push(new Wood(ent.x + 15, ent.y + 10, 15));
                            if (Math.random() > 0.5) worldEntities.push(new Stick(ent.x, ent.y + 15, 12));
                        }
                    } else if (ent.type === 'cactus') {
                        if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('Wood', ent.x, ent.y, {size: 15});
                        else worldEntities.push(new Wood(ent.x, ent.y, 15));
                    } else if (ent.type === 'rock') {
                        if (typeof spawnEntityNetworked === 'function') {
                            spawnEntityNetworked('Stone', ent.x - 10, ent.y - 10, {size: 10});
                            spawnEntityNetworked('Stone', ent.x + 10, ent.y + 10, {size: 10});
                        } else {
                            worldEntities.push(new Stone(ent.x - 10, ent.y - 10, 10));
                            worldEntities.push(new Stone(ent.x + 10, ent.y + 10, 10));
                        }
                    } else if (ent.type === 'enemy' && ent.constructor.name !== 'Panda') {
                        if (ent.dying !== undefined) {
                            ent.health = 0;
                            ent.active = true; 
                        }
                    }
                } else {
                    if (ent.type === 'enemy') {
                        ent.knockbackX = player.attackDir.x * 12;
                        ent.knockbackY = player.attackDir.y * 12;
                        if (ent.aggro !== undefined) ent.aggro = true; 
                    }
                }

                break; 
            }
        }
    }
}