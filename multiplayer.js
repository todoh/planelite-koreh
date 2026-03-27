// planelite lite/multiplayer.js

const firebaseConfig = {
  apiKey: "AIzaSyBxlmzjYjOEAwc_DVtFpt9DnN7XnuRkbKw",
  authDomain: "silenos-fc5e5.firebaseapp.com",
  databaseURL: "https://silenos-fc5e5-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "silenos-fc5e5",
  storageBucket: "silenos-fc5e5.firebasestorage.app",
  messagingSenderId: "314671855826",
  appId: "1:314671855826:web:ea0af5cd962baa1fd6150b",
  measurementId: "G-V636CRYZ8X"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

let isMultiplayerActive = false;
let isHost = false; 
let myPlayerId = "player_" + Math.random().toString(36).substr(2, 9);
let otherServerPlayers = {};

function joinMultiplayer() {
    isPaused = true;
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Conectando al servidor...";
    
    db.ref('server/worldSave').once('value').then((snapshot) => {
        const dataStr = snapshot.val();
        
        if (dataStr) {
            isHost = false;
            loadMultiplayerWorld(dataStr);
        } else {
            isHost = true;
            if (typeof generateNewWorld === 'function') generateNewWorld();
            saveMultiplayerWorld(); 
        }
        
        isMultiplayerActive = true;
        hideMainMenu();
        startMultiplayerSync();
        btn.innerText = originalText;
    }).catch(err => {
        alert("Error conectando al servidor: " + err.message);
        btn.innerText = originalText;
    });
}

function saveMultiplayerWorld() {
    if (!isMultiplayerActive || !isHost) return; 
    
    const saveData = {
        world: {
            dayTime: typeof dayTime !== 'undefined' ? dayTime : 0.6,
            currentPlane: typeof currentPlane !== 'undefined' ? currentPlane : 'surface',
            caveGrid: typeof caveGrid !== 'undefined' ? caveGrid : {},
            terrainSeed: typeof r !== 'undefined' ? [...r] : []
        },
        entities: worldEntities.map(e => {
            let entData = {
                className: e.constructor.name,
                x: e.x, y: e.y, size: e.size,
                active: e.active, health: e.health,
                plane: e.plane || 'surface'
            };

            if (e.type === 'npc' || e.isSamurai) {
                entData.tool = e.equipment ? e.equipment.weapon : null;
                entData.friendship = e.friendship;
                entData.gender = e.gender;
                entData.visuals = e.visuals; 
                if (e.inventory) entData.inventory = JSON.parse(JSON.stringify(e.inventory));
            }
            if (e.constructor.name === 'Tree' || e.constructor.name === 'Sapling' || e.type === 'tree') {
                entData.configName = e.configName;
                entData.state = e.state;
                entData.stageTimer = e.stageTimer;
            }
            if (e.constructor.name === 'PlantedLemonTree' || e.constructor.name === 'PlantedWheat' || e.constructor.name === 'PlantedCannabis') {
                entData.stage = e.stage;
                entData.age = e.age;
                entData.isHarvestable = e.isHarvestable;
            }
            if (e.type === 'chest' || e.type === 'megaChest' || e.type === 'starterChest') {
                entData.isOpen = e.isOpen;
                if (e.inventory) entData.inventory = JSON.parse(JSON.stringify(e.inventory));
            }
            if (e.constructor.name === 'Flower') entData.variant = e.variant;
            if (e.constructor.name === 'Panda') entData.aggro = e.aggro;

            return entData;
        })
    };

    db.ref('server/worldSave').set(JSON.stringify(saveData));
}

function loadMultiplayerWorld(dataStr) {
    worldEntities.forEach(ent => {
        if(ent && ent.mesh && ent.mesh.parent) scene.remove(ent.mesh);
        if(ent && ent.sprite3D && ent.sprite3D.parent) scene.remove(ent.sprite3D);
    });
    worldEntities.length = 0;

    const data = JSON.parse(dataStr);
    
    player.x = 0;
    player.y = 0;
    player.health = 100;
    
    if (data.world) {
        if (typeof dayTime !== 'undefined') dayTime = data.world.dayTime;
        if (typeof currentPlane !== 'undefined') currentPlane = data.world.currentPlane;
        if (data.world.terrainSeed && data.world.terrainSeed.length > 0 && typeof r !== 'undefined') {
            r.length = 0; 
            data.world.terrainSeed.forEach(val => r.push(val));
        }
    }
    
    const classes = { 
        Tree, Rock, Berry, Apple, Pear, Lemon, Orange, Mushroom, Stick, Stone, 
        Wood, Sapling, Meat, PineTree, Flower, Cactus, CherryTree, Bamboo, 
        PlantedLemonTree, PlantedWheat, PlantedCannabis, Wheat, Cannabis, Chest, MegaChest, StarterChest, Hut, CaveEntrance, 
        CaveExit, CaveWall, Torii, Temple, Dojo, CrystalCluster, Bicycle, Seed,
        NPC, Samurai, Deer, Rabbit, Panda, Enemy
    };
    
    for (let eData of data.entities) {
        if (!eData.active) continue;
        
        if (classes[eData.className]) {
            let ent;
            
            let baseSize = eData.size || 15;
            if (['Berry', 'Apple', 'Pear', 'Lemon', 'Orange', 'Mushroom', 'Meat', 'Stick', 'Stone', 'Temple', 'Dojo', 'Wheat', 'Cannabis'].includes(eData.className)) {
                baseSize = baseSize / 1.5;
            } else if (['Wood', 'CrystalCluster'].includes(eData.className)) {
                baseSize = baseSize / 2.5;
            } else if (eData.className === 'Rabbit') {
                baseSize = baseSize / 1.8;
            } else if (eData.className === 'PineTree') {
                baseSize = baseSize / 1.2;
            }

            if (eData.className === 'Flower') ent = new classes[eData.className](eData.x, eData.y, eData.variant);
            else if (eData.className === 'Tree' || eData.className === 'Sapling' || eData.className === 'Seed') ent = new classes[eData.className](eData.x, eData.y, baseSize, eData.configName);
            else if (eData.className === 'CaveWall') ent = new classes[eData.className](eData.x / 40, eData.y / 40); 
            else if (['CaveEntrance', 'CaveExit', 'PlantedLemonTree', 'PlantedWheat', 'PlantedCannabis', 'Bicycle'].includes(eData.className)) ent = new classes[eData.className](eData.x, eData.y); 
            else if (eData.className === 'Samurai') ent = new classes[eData.className](eData.x, eData.y, eData.visuals); 
            else if (eData.className === 'NPC') ent = new classes[eData.className](eData.x, eData.y, eData.tool, eData.visuals);
            else ent = new classes[eData.className](eData.x, eData.y, baseSize);
            
            if (ent) {
                if (eData.health !== undefined) ent.health = eData.health;
                if (eData.plane !== undefined) ent.plane = eData.plane;
                
                if (eData.className === 'Tree' || eData.className === 'Sapling') {
                    ent.state = eData.state || 'ADULT';
                    ent.stageTimer = eData.stageTimer || 0;
                    if (typeof ent.updateVisuals === 'function') ent.updateVisuals();
                }
                
                if (eData.className === 'PlantedLemonTree' || eData.className === 'PlantedWheat' || eData.className === 'PlantedCannabis') {
                    ent.stage = eData.stage || 0;
                    ent.age = eData.age || 0;
                    ent.isHarvestable = eData.isHarvestable || false;
                    
                    if (eData.className === 'PlantedLemonTree') {
                        if (ent.stage === 0) ent.buildRealisticSprout();
                        else if (ent.stage === 1) ent.buildRealisticSmallTree();
                        else if (ent.stage === 2) ent.buildRealisticAdultTree();
                        else if (ent.stage === 3) ent.buildRealisticFruitTree();
                    } else if (eData.className === 'PlantedWheat' || eData.className === 'PlantedCannabis') {
                        ent.buildStage();
                    }
                }

                if (ent.type === 'npc' || ent.isSamurai) {
                    if (eData.friendship !== undefined) ent.friendship = eData.friendship;
                    if (eData.gender !== undefined) ent.gender = eData.gender;
                    if (eData.inventory) ent.inventory = eData.inventory;
                }

                if (ent.type === 'chest' || ent.type === 'megaChest' || ent.type === 'starterChest') {
                    ent.isOpen = eData.isOpen || false;
                    if (ent.isOpen) {
                        ent.openAnimProgress = 1;
                        if (ent.lidGroup) ent.lidGroup.rotation.x = -(Math.PI * 0.6);
                    }
                    if (eData.inventory && ent.inventory) ent.inventory = eData.inventory;
                }

                if (eData.className === 'Panda') {
                    ent.aggro = eData.aggro || false;
                    if (ent.aggro) ent.speed = 3.5;
                }

                worldEntities.push(ent);
            }
        }
    }
    
    if (typeof updateUI === 'function') updateUI();
}

function startMultiplayerSync() {
    setInterval(() => {
        if (!isMultiplayerActive || isPaused) return;
        db.ref('server/players/' + myPlayerId).set({
            x: Math.floor(player.x),
            y: Math.floor(player.y),
            facing: player.facing,
            isMoving: player.isMoving,
            health: player.health,
            timestamp: Date.now()
        });
    }, 100);

    db.ref('server/players').on('value', (snap) => {
        const playersData = snap.val() || {};
        const now = Date.now();
        otherServerPlayers = {}; 
        
        for (let pid in playersData) {
            if (pid !== myPlayerId) {
                if (now - playersData[pid].timestamp < 3000) {
                    otherServerPlayers[pid] = playersData[pid];
                }
            }
        }
    });

    if (isHost) {
        setInterval(() => {
            if (isMultiplayerActive && !isPaused) saveMultiplayerWorld();
        }, 15000);

        setInterval(() => {
            if (!isMultiplayerActive || isPaused) return;
            let dynamicData = {};
            worldEntities.forEach((ent, index) => {
                if (ent.active && (ent.type === 'enemy' || ent.type === 'npc')) {
                    dynamicData[index] = {
                        x: Math.floor(ent.x),
                        y: Math.floor(ent.y),
                        health: ent.health,
                        facing: ent.facing || 'down'
                    };
                }
            });
            db.ref('server/dynamicEntities').set(dynamicData);
        }, 100);

        setInterval(() => {
            if (!isMultiplayerActive || isPaused) return;
            db.ref('server/worldTime').set(typeof dayTime !== 'undefined' ? dayTime : 0.6);
        }, 5000);

    } else {
        db.ref('server/dynamicEntities').on('value', (snap) => {
            if (!isMultiplayerActive || isPaused) return;
            const data = snap.val() || {};
            
            for (let index in data) {
                let ent = worldEntities[index];
                if (ent && ent.active) {
                    ent.x = data[index].x;
                    ent.y = data[index].y;
                    ent.health = data[index].health;
                    if (data[index].facing) ent.facing = data[index].facing;
                }
            }
        });

        db.ref('server/worldTime').on('value', (snap) => {
            if (!isMultiplayerActive || isPaused) return;
            const t = snap.val();
            if (t !== null && typeof dayTime !== 'undefined') dayTime = t;
        });
    }

    db.ref('server/worldEvents').on('child_added', (snap) => {
        const event = snap.val();
        if (!event || event.sender === myPlayerId) return; 
        
        if (event.type === 'damage') {
            let ent = worldEntities[event.entityIndex];
            if (ent) {
                ent.health = event.health;
                if (ent.health <= 0) ent.active = false;
            }
        } else if (event.type === 'pickup') {
            let ent = worldEntities[event.entityIndex];
            if (ent) ent.active = false; 
        } else if (event.type === 'spawn') {
            spawnLocalEntity(event.className, event.x, event.y, event.props || {});
        } else if (event.type === 'chestUpdate') {
            let ent = worldEntities[event.entityIndex];
            if (ent && (ent.type === 'chest' || ent.type === 'megaChest' || ent.type === 'starterChest')) {
                ent.isOpen = event.isOpen;
                if (event.inventory) ent.inventory = event.inventory;
                if (ent.isOpen && ent.lidGroup) ent.lidGroup.rotation.x = -(Math.PI * 0.6);
                else if (!ent.isOpen && ent.lidGroup) ent.lidGroup.rotation.x = 0;
            }
        } else if (event.type === 'npcUpdate') {
            let ent = worldEntities[event.entityIndex];
            if (ent && (ent.type === 'npc' || ent.isSamurai)) {
                if (event.friendship !== undefined) ent.friendship = event.friendship;
                if (event.inventory) ent.inventory = event.inventory;
                if (event.tool && typeof ent.equipTool === 'function') ent.equipTool(event.tool);
            }
        }
    });
}

function spawnEntityNetworked(className, x, y, props = {}) {
    if (isMultiplayerActive) {
        db.ref('server/worldEvents').push({
            type: 'spawn',
            className: className,
            x: x,
            y: y,
            props: props,
            sender: myPlayerId,
            timestamp: Date.now()
        });
        spawnLocalEntity(className, x, y, props);
    } else {
        spawnLocalEntity(className, x, y, props);
    }
}

function spawnLocalEntity(className, x, y, props) {
    const classes = { Wood, Stone, Stick, Meat, PlantedLemonTree, PlantedWheat, PlantedCannabis, Wheat, Cannabis, Hut, Bicycle, Chest, MegaChest, StarterChest, Sapling };
    if (classes[className]) {
        let ent;
        if (className === 'Sapling') ent = new classes[className](x, y, props.configName);
        else ent = new classes[className](x, y, props.size || 15);
        worldEntities.push(ent);
    }
}

function broadcastDamage(entityIndex, newHealth) {
    if (!isMultiplayerActive) return;
    db.ref('server/worldEvents').push({
        type: 'damage',
        entityIndex: entityIndex,
        health: newHealth,
        sender: myPlayerId,
        timestamp: Date.now()
    });
}

function broadcastChestUpdate(entityIndex, chestObj) {
    if (!isMultiplayerActive) return;
    db.ref('server/worldEvents').push({
        type: 'chestUpdate',
        entityIndex: entityIndex,
        isOpen: chestObj.isOpen,
        inventory: chestObj.inventory || {},
        sender: myPlayerId,
        timestamp: Date.now()
    });
}

function broadcastNPCUpdate(entityIndex, npcObj) {
    if (!isMultiplayerActive) return;
    db.ref('server/worldEvents').push({
        type: 'npcUpdate',
        entityIndex: entityIndex,
        friendship: npcObj.friendship,
        inventory: npcObj.inventory || {},
        tool: npcObj.equipment ? npcObj.equipment.weapon : null,
        sender: myPlayerId,
        timestamp: Date.now()
    });
}

function requestItemPickup(entityIndex, itemType) {
    if (!isMultiplayerActive) return false;
    
    let success = false;
    const itemRef = db.ref('server/droppedItemsState/' + entityIndex);
    
    itemRef.transaction((currentState) => {
        if (currentState === 'picked') return undefined; 
        return 'picked'; 
    }, (error, committed) => {
        if (committed) {
            if (player.inventory[itemType] !== undefined) player.inventory[itemType]++;
            else player.inventory[itemType] = 1;
            
            if (worldEntities[entityIndex]) worldEntities[entityIndex].active = false;
            
            db.ref('server/worldEvents').push({
                type: 'pickup',
                entityIndex: entityIndex,
                sender: myPlayerId,
                timestamp: Date.now()
            });

            if (typeof updateUI === 'function') updateUI();
            if (typeof showLootNotification === 'function') showLootNotification(itemType, 1);
        }
    });

    return true; 
}

function drawMultiplayerPlayers(ctx) {
    if (!isMultiplayerActive) return;

    for (let pid in otherServerPlayers) {
        let op = otherServerPlayers[pid];
        
        ctx.save();
        ctx.translate(op.x, op.y);
        
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(0, 5, 16, 7, 0, 0, Math.PI*2);
        ctx.fill();

        let bounce = op.isMoving ? Math.abs(Math.sin(Date.now() * 0.01)) * 2 : 0;
        ctx.translate(0, -bounce - 14);

        if (typeof Assets !== 'undefined' && Assets.player && Assets.player.complete) {
            let size = 40;
            if (op.facing === 'left') {
                ctx.scale(-1, 1);
            }
            ctx.drawImage(Assets.player, -size / 2, -size / 2, size, size);
        } else {
            ctx.fillStyle = '#3498db';
            ctx.beginPath(); ctx.arc(0, -20, 15, 0, Math.PI*2); ctx.fill();
        }
        
        ctx.restore();
        
        ctx.save();
        ctx.translate(op.x, op.y);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.shadowColor = "black";
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        ctx.shadowBlur = 2;
        ctx.fillText("Jugador", 0, -45 - bounce);
        ctx.restore();
    }
}