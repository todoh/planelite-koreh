// planelite lite/npcTypes.js

class NPC extends NPCBase {
    constructor(x, y, tool = null, savedVisuals = null) {
        super(x, y, 'villager', null, savedVisuals);
        
        const skinM = new THREE.MeshLambertMaterial({ color: this.visuals.skin });
        const shirtM = new THREE.MeshLambertMaterial({ color: this.visuals.shirt }); 
        const pantsM = new THREE.MeshLambertMaterial({ color: this.visuals.pants });

        const torso = new THREE.Mesh(new THREE.BoxGeometry(14, 16, 7), shirtM);
        torso.position.y = 22;
        torso.castShadow = true;

        const head = new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), skinM);
        head.castShadow = true;

        this.armR = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), skinM);
        this.armR.position.set(9, -2, 0);
        this.armR.castShadow = true;

        this.equipTool(tool);

        const armL = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), skinM);
        armL.position.set(-9, -2, 0);
        armL.castShadow = true;

        const legR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), pantsM);
        legR.position.set(4, -13.5, 0);
        legR.castShadow = true;

        const legL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), pantsM);
        legL.position.set(-4, -13.5, 0);
        legL.castShadow = true;

        this.buildMesh(torso, head, this.armR, armL, legR, legL);
    }

    equipTool(tool) {
        this.equipment.weapon = tool;
        this.armR.children = this.armR.children.filter(c => c.type !== 'Group');
        if (!tool) return;
        const toolGroup = new THREE.Group();
        if (tool === 'axe') {
            const h = new THREE.Mesh(new THREE.BoxGeometry(1.2, 12, 1.2), new THREE.MeshLambertMaterial({ color: 0x8d6e63 }));
            const hd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 5, 4), new THREE.MeshLambertMaterial({ color: 0x78909c }));
            hd.position.set(0, 4, 2); toolGroup.add(h); toolGroup.add(hd);
        } else if (tool === 'pickaxe') {
            const h = new THREE.Mesh(new THREE.BoxGeometry(1.2, 12, 1.2), new THREE.MeshLambertMaterial({ color: 0x8d6e63 }));
            const hd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3, 10), new THREE.MeshLambertMaterial({ color: 0x78909c }));
            hd.position.set(0, 4, 0); toolGroup.add(h); toolGroup.add(hd);
        } else if (tool === 'stick') {
            toolGroup.add(new THREE.Mesh(new THREE.BoxGeometry(1.2, 12, 1.2), new THREE.MeshLambertMaterial({ color: 0x5d4037 })));
        }
        toolGroup.position.set(0, -6, 2); toolGroup.rotation.x = -Math.PI / 16; 
        this.armR.add(toolGroup);
    }
}

class Samurai extends NPCBase {
    constructor(x, y, savedVisuals = null) {
        super(x, y, 'samurai', 'man', savedVisuals); 
        this.isSamurai = true; 
        
        if (!savedVisuals) {
            this.visuals.shirt = '#8e44ad'; 
            this.visuals.pants = '#2c3e50'; 
            this.visuals.hair = '#111111';
            this.visuals.hasCape = true;
            this.visuals.capeColor = '#c0392b'; 
        }

        const skinM = new THREE.MeshLambertMaterial({ color: this.visuals.skin });
        const armorM = new THREE.MeshLambertMaterial({ color: 0x8e44ad }); 
        const goldM = new THREE.MeshLambertMaterial({ color: 0xf1c40f });

        const torso = new THREE.Mesh(new THREE.BoxGeometry(16, 16, 9), armorM);
        torso.position.y = 22;
        torso.castShadow = true;

        const head = new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), skinM);
        head.castShadow = true;

        const helmet = new THREE.Mesh(new THREE.ConeGeometry(9, 6, 4), armorM);
        helmet.rotation.y = Math.PI / 4; helmet.position.set(0, 6, 0); head.add(helmet);
        const horns = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 2), goldM);
        horns.position.set(0, 4, 5); head.add(horns);

        const katana = new THREE.Mesh(new THREE.BoxGeometry(1, 22, 2), new THREE.MeshLambertMaterial({color: 0x95a5a6}));
        katana.position.set(0, 0, -5); katana.rotation.z = Math.PI / 4; torso.add(katana);

        const armR = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), armorM);
        armR.position.set(10, -2, 0); armR.castShadow = true;
        const armL = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), armorM);
        armL.position.set(-10, -2, 0); armL.castShadow = true;

        const legR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), armorM);
        legR.position.set(4, -13.5, 0); legR.castShadow = true;
        const legL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), armorM);
        legL.position.set(-4, -13.5, 0); legL.castShadow = true;

        this.buildMesh(torso, head, armR, armL, legR, legL);
    }
}

let currentConversingNPC = null;

function startConversation(npc) {
    if (isPaused && !currentConversingNPC) return; 
    
    isPaused = true;
    currentConversingNPC = npc;
    
    npc.idleTimer = 200; 
    const targetRot = -Math.atan2(player.y - npc.y, player.x - npc.x) + Math.PI/2;
    npc.mesh.rotation.y = targetRot;

    const overlay = document.getElementById('dialogueOverlay');
    if(overlay) overlay.style.display = 'flex';
    
    updateDialogueTree(npc);
}

function updateDialogueTree(npc) {
    const nameEl = document.getElementById('dialogueName');
    const textEl = document.getElementById('dialogueText');
    const choicesEl = document.getElementById('dialogueChoices');
    
    let title = npc.gender === 'man' ? 'Aldeano' : 'Aldeana';
    if (npc.isSamurai) title = 'Samurái';

    nameEl.innerText = `${title} (Amistad: ${Math.floor(npc.friendship)})`;
    
    let greeting = "";
    if (npc.isSamurai) {
        if (npc.friendship >= 20) greeting = "Honor y gloria, amigo. Mi katana está a tu servicio.";
        else if (npc.friendship <= -10) greeting = "Vete, indigno. No deshonres estas tierras.";
        else if (npc.mind.memory.timesTalked === 0) greeting = "Saludos, viajero. Mantén la paz en este dojo.";
        else greeting = "¿Buscas el camino de la espada?";
    } else {
        if (npc.friendship >= 50) {
            greeting = npc.gender === 'man' ? "¡Hola jefe! He estado trabajando duro, mira lo que tengo." : "¡Qué alegría verte! He guardado algunas cosas para ti.";
        } else if (npc.friendship >= 20) {
            greeting = npc.gender === 'man' ? "¡Amigo mío! Qué bueno verte por aquí otra vez." : "¡Hola! Me alegra mucho verte de nuevo.";
        } else if (npc.friendship <= -10) {
            greeting = npc.gender === 'man' ? "¿Qué quieres ahora? Déjame en paz." : "No tengo ganas de hablar contigo, vete.";
        } else {
            if (npc.mind.memory.timesTalked === 0) {
                greeting = npc.gender === 'man' ? "Hola, forastero. Si me das una herramienta podría ser de ayuda en la aldea." : "Saludos, viajero. Sin herramientas no puedo hacer gran cosa...";
            } else {
                greeting = npc.gender === 'man' ? "¿Necesitas algo?" : "Dime, ¿en qué te puedo ayudar?";
            }
        }
    }
    
    textEl.innerText = greeting;
    choicesEl.innerHTML = '';
    
    createDialogueChoice(choicesEl, "¡Hola! ¿Qué tal el día? (+ Amistad)", () => endConversation(npc, 5));
    
    if (!npc.isSamurai && !npc.equipment.weapon) {
        if (player.inventory.axe > 0) {
            createDialogueChoice(choicesEl, "Toma esta Hacha (Empieza a talar)", () => {
                player.inventory.axe--;
                npc.equipTool('axe');
                npc.targetEntity = null; 
                if (typeof updateUI === 'function') updateUI();
                endConversation(npc, 25); 
            });
        }
        if (player.inventory.pickaxe > 0) {
            createDialogueChoice(choicesEl, "Toma este Pico (Empieza a minar)", () => {
                player.inventory.pickaxe--;
                npc.equipTool('pickaxe');
                npc.targetEntity = null; 
                if (typeof updateUI === 'function') updateUI();
                endConversation(npc, 25);
            });
        }
    }

    if (npc.friendship >= 50) {
        createDialogueChoice(choicesEl, "Ver recursos recolectados", () => openNPCTrade(npc));
    } else {
        createDialogueChoice(choicesEl, "[Recoger recursos] (Requiere Amistad > 50)", () => {  });
        choicesEl.lastChild.style.opacity = '0.5';
        choicesEl.lastChild.style.cursor = 'not-allowed';
    }

    createDialogueChoice(choicesEl, "Adiós.", () => endConversation(npc, 0));
}

function createDialogueChoice(container, text, callback) {
    const btn = document.createElement('button');
    btn.className = 'dialogue-btn';
    btn.innerText = text;
    btn.onclick = callback;
    container.appendChild(btn);
}

function endConversation(npc, friendshipChange) {
    npc.friendship += friendshipChange;
    npc.mind.memory.timesTalked++;
    npc.mind.addMemory("Habló con el jugador. Cambio de amistad: " + friendshipChange);
    
    if (typeof broadcastNPCUpdate === 'function') {
        broadcastNPCUpdate(worldEntities.indexOf(npc), npc);
    }
    
    const overlay = document.getElementById('dialogueOverlay');
    if(overlay) overlay.style.display = 'none';
    
    currentConversingNPC = null;
    isPaused = false;
}

function openNPCTrade(npc) {
    const dialogueOverlay = document.getElementById('dialogueOverlay');
    if(dialogueOverlay) dialogueOverlay.style.display = 'none';

    const tradeOverlay = document.getElementById('npcTradeOverlay');
    if(tradeOverlay) tradeOverlay.style.display = 'flex';

    renderNPCTradeGrid(npc);
}

function closeNPCTrade() {
    const tradeOverlay = document.getElementById('npcTradeOverlay');
    if(tradeOverlay) tradeOverlay.style.display = 'none';
    currentConversingNPC = null;
    isPaused = false;
}

function renderNPCTradeGrid(npc) {
    const grid = document.getElementById('npcTradeGrid');
    if(!grid) return;
    grid.innerHTML = '';

    let hasItems = false;
    for (let [item, count] of Object.entries(npc.inventory)) {
        if (count > 0) {
            hasItems = true;
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';

            const img = document.createElement('img');
            img.src = get3DIcon(item); 
            slot.appendChild(img);

            const countBadge = document.createElement('div');
            countBadge.className = 'item-count';
            countBadge.innerText = 'x' + count;
            slot.appendChild(countBadge);

            slot.onclick = () => {
                npc.inventory[item]--;
                player.inventory[item] = (player.inventory[item] || 0) + 1;
                
                if (typeof broadcastNPCUpdate === 'function') {
                    broadcastNPCUpdate(worldEntities.indexOf(npc), npc);
                }

                renderNPCTradeGrid(npc); 
                if (typeof updateUI === 'function') updateUI(); 
            };

            grid.appendChild(slot);
        }
    }

    if (!hasItems) {
        grid.innerHTML = '<p style="grid-column: 1 / -1; color: #aaa; text-align: center; margin: 10px 0;">No tiene recursos actualmente.</p>';
    }
}