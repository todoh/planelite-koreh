// planelite lite/saveSystem.js

let gameStarted = false;

function showMainMenu() {
    isPaused = true;
    const overlay = document.getElementById('mainMenuOverlay');
    if (overlay) overlay.style.display = 'flex';
    
    const btnSave = document.getElementById('btnSaveGame');
    if (btnSave) {
        btnSave.style.display = gameStarted ? 'block' : 'none';
    }
    
    if (!gameStarted) {
        const healthUI = document.getElementById('healthOverlay');
        const invUI = document.getElementById('inventoryBar');
        if (healthUI) healthUI.style.display = 'none';
        if (invUI) invUI.style.display = 'none';
    }
    
    renderSaveList();
}

function hideMainMenu() {
    const overlay = document.getElementById('mainMenuOverlay');
    if (overlay) overlay.style.display = 'none';
    
    const healthUI = document.getElementById('healthOverlay');
    const invUI = document.getElementById('inventoryBar');
    if (healthUI) healthUI.style.display = 'flex';
    if (invUI) invUI.style.display = 'flex';

    isPaused = false;
    gameStarted = true;
}

function startNewGame() {
    if (typeof generateNewWorld === 'function') {
        generateNewWorld(); 
    }
    
    if (typeof AudioSystem !== 'undefined') {
        if (!AudioSystem.listener) {
            AudioSystem.init(typeof camera !== 'undefined' ? camera : { add: () => {} });
            if (typeof StepSynthesizer !== 'undefined') StepSynthesizer.injectAllIntoAudioSystem(AudioSystem);
            if (typeof SwingSynthesizer !== 'undefined') SwingSynthesizer.injectAllIntoAudioSystem(AudioSystem);
            if (typeof VacaSynthesizer !== 'undefined') VacaSynthesizer.injectIntoAudioSystem(AudioSystem);
        } else {
            AudioSystem.unlockAudio();
        }
    }
    if (typeof FootstepController !== 'undefined') {
        FootstepController.init(player);
    }

    hideMainMenu();
}

function renderSaveList() {
    const listDiv = document.getElementById('saveList');
    if (!listDiv) return;
    
    listDiv.innerHTML = '<h3 style="margin-top:0; font-size:16px;">Partidas Guardadas:</h3>';
    
    let saves = JSON.parse(localStorage.getItem('planelite_saves') || '[]');
    if (saves.length === 0) {
        listDiv.innerHTML += '<p style="color:#aaa; font-size:14px;">No hay partidas guardadas.</p>';
    } else {
        saves.forEach(slot => {
            let btn = document.createElement('button');
            btn.className = 'menu-btn-small';
            btn.innerText = 'Cargar ' + slot;
            btn.onclick = (e) => {
                e.stopPropagation(); 
                loadGame(slot);
            };
            
            let delBtn = document.createElement('button');
            delBtn.className = 'menu-btn-small delete';
            delBtn.innerText = 'X';
            delBtn.onclick = (e) => {
                e.stopPropagation(); 
                deleteSave(slot);
            };
            
            let row = document.createElement('div');
            row.style.display = 'flex';
            row.style.gap = '10px';
            row.style.marginBottom = '10px';
            row.appendChild(btn);
            row.appendChild(delBtn);
            listDiv.appendChild(row);
        });
    }
}

function saveCurrentGame() {
    const modal = document.getElementById('saveModalOverlay');
    const input = document.getElementById('saveNameInput');
    if (modal && input) {
        input.value = "Partida " + new Date().toLocaleDateString().replace(/\//g, '-');
        modal.style.display = 'flex';
    }
}

function closeSaveModal() {
    const modal = document.getElementById('saveModalOverlay');
    if (modal) {
        modal.style.display = 'none';
    }
}

function confirmSaveGame() {
    const input = document.getElementById('saveNameInput');
    if (!input) return;
    
    let slotName = input.value.trim();
    if (!slotName) {
        alert("Por favor, introduce un nombre válido.");
        return;
    }

    const saveData = {
        player: {
            x: player.x,
            y: player.y,
            health: player.health,
            inventory: JSON.parse(JSON.stringify(player.inventory)),
            equipment: JSON.parse(JSON.stringify(player.equipment)),
            isMounted: player.isMounted
        },
        world: {
            dayTime: typeof dayTime !== 'undefined' ? dayTime : 0.6,
            currentPlane: typeof currentPlane !== 'undefined' ? currentPlane : 'surface',
            caveGrid: typeof caveGrid !== 'undefined' ? JSON.parse(JSON.stringify(caveGrid)) : {},
            terrainSeed: typeof r !== 'undefined' ? [...r] : [] 
        },
        entities: worldEntities.map(e => {
            let entData = {
                className: e.constructor.name,
                x: e.x,
                y: e.y,
                size: e.size,
                active: e.active,
                health: e.health,
                plane: e.plane || 'surface'
            };

            if (e.type === 'npc' || e.isSamurai) {
                entData.tool = e.equipment ? e.equipment.weapon : null;
                entData.friendship = e.friendship;
                entData.gender = e.gender;
                entData.visuals = e.visuals; 
                if (e.memory) entData.memory = JSON.parse(JSON.stringify(e.memory));
                if (e.mind && e.mind.memory) entData.mindMemory = JSON.parse(JSON.stringify(e.mind.memory));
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
            if (e.constructor.name === 'Flower') {
                entData.variant = e.variant;
            }
            if (e.constructor.name === 'Panda') {
                entData.aggro = e.aggro;
            }

            return entData;
        })
    };

    localStorage.setItem('planelite_save_' + slotName, JSON.stringify(saveData));
    let saves = JSON.parse(localStorage.getItem('planelite_saves') || '[]');
    if (!saves.includes(slotName)) {
        saves.push(slotName);
        localStorage.setItem('planelite_saves', JSON.stringify(saves));
    }
    
    closeSaveModal();
    renderSaveList();
}

function loadGame(slotName) {
    const dataStr = localStorage.getItem('planelite_save_' + slotName);
    if (!dataStr) return;
    
    worldEntities.forEach(ent => {
        if(ent && ent.mesh && ent.mesh.parent) scene.remove(ent.mesh);
        if(ent && ent.sprite3D && ent.sprite3D.parent) scene.remove(ent.sprite3D);
    });
    worldEntities.length = 0;

    const data = JSON.parse(dataStr);
    
    player.x = data.player.x;
    player.y = data.player.y;
    player.health = data.player.health;
    player.inventory = data.player.inventory;
    player.equipment = data.player.equipment;
    player.isMounted = data.player.isMounted || false;
    
    if (data.world) {
        if (typeof dayTime !== 'undefined') dayTime = data.world.dayTime;
        if (typeof currentPlane !== 'undefined') currentPlane = data.world.currentPlane;
        if (typeof caveGrid !== 'undefined') {
            for (let key in caveGrid) delete caveGrid[key]; 
            Object.assign(caveGrid, data.world.caveGrid);
        }
        if (data.world.terrainSeed && data.world.terrainSeed.length > 0 && typeof r !== 'undefined') {
            r.length = 0; 
            data.world.terrainSeed.forEach(val => r.push(val));
        }
    }
    
    if (typeof updatePlaneVisibility === 'function') updatePlaneVisibility();

    const classes = { 
        Tree, Rock, Berry, Apple, Pear, Lemon, Orange, Mushroom, Stick, Stone, 
        Wood, Sapling, Meat, PineTree, Flower, Cactus, CherryTree, Bamboo, 
        PlantedLemonTree, PlantedWheat, PlantedCannabis, Wheat, Cannabis, Chest, MegaChest, StarterChest, Hut, CaveEntrance, 
        CaveExit, CaveWall, Torii, Temple, Dojo, CrystalCluster, Bicycle, Seed,
        NPC, Samurai, Deer, Rabbit, Panda, Enemy, Bandera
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
            
            if (eData.className === 'Flower') {
                ent = new classes[eData.className](eData.x, eData.y, eData.variant);
            } else if (eData.className === 'Tree' || eData.className === 'Sapling' || eData.className === 'Seed') {
                ent = new classes[eData.className](eData.x, eData.y, baseSize, eData.configName);
            } else if (eData.className === 'CaveWall') {
                ent = new classes[eData.className](eData.x / 40, eData.y / 40); 
            } else if (['CaveEntrance', 'CaveExit', 'PlantedLemonTree', 'PlantedWheat', 'PlantedCannabis', 'Bicycle'].includes(eData.className)) {
                ent = new classes[eData.className](eData.x, eData.y); 
            } else if (eData.className === 'Samurai') {
                ent = new classes[eData.className](eData.x, eData.y, eData.visuals); 
            } else if (eData.className === 'NPC') {
                ent = new classes[eData.className](eData.x, eData.y, eData.tool, eData.visuals);
            } else {
                ent = new classes[eData.className](eData.x, eData.y, baseSize);
            }
            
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
                    if (eData.memory) ent.memory = eData.memory;
                    if (eData.mindMemory && ent.mind) ent.mind.memory = eData.mindMemory;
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

    if (typeof AudioSystem !== 'undefined') {
        if (!AudioSystem.listener) {
            AudioSystem.init(typeof camera !== 'undefined' ? camera : { add: () => {} });
            if (typeof StepSynthesizer !== 'undefined') StepSynthesizer.injectAllIntoAudioSystem(AudioSystem);
            if (typeof SwingSynthesizer !== 'undefined') SwingSynthesizer.injectAllIntoAudioSystem(AudioSystem);
            if (typeof VacaSynthesizer !== 'undefined') VacaSynthesizer.injectIntoAudioSystem(AudioSystem);
        } else {
            AudioSystem.unlockAudio();
        }
    }
    if (typeof FootstepController !== 'undefined') {
        FootstepController.init(player);
    }

    hideMainMenu();
}

function deleteSave(slotName) {
    if(confirm("¿Seguro que quieres borrar la partida " + slotName + "?")) {
        localStorage.removeItem('planelite_save_' + slotName);
        let saves = JSON.parse(localStorage.getItem('planelite_saves') || '[]');
        saves = saves.filter(s => s !== slotName);
        localStorage.setItem('planelite_saves', JSON.stringify(saves));
        renderSaveList();
    }
}

window.addEventListener('mousedown', (e) => {
    const saveModalOverlay = document.getElementById('saveModalOverlay');
    const mainMenuOverlay = document.getElementById('mainMenuOverlay');
    
    if (e.target === saveModalOverlay) {
        closeSaveModal();
    }
    
    if (e.target === mainMenuOverlay && gameStarted) {
        hideMainMenu();
    }
});

window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
        const modal = document.getElementById('saveModalOverlay');
        const overlay = document.getElementById('mainMenuOverlay');
        
        if (modal && modal.style.display === 'flex') {
            closeSaveModal();
            return;
        }
        
        if (overlay && overlay.style.display === 'flex') {
            if (gameStarted) hideMainMenu();
        } else {
            showMainMenu();
        }
    }
});