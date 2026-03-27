class NPC {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 20;
        this.type = 'npc';
        this.solid = true;
        this.collectable = false;
        this.active = true;
        
        // --- SISTEMA DE ESTADO Y MEMORIA ---
        this.gender = Math.random() > 0.5 ? 'man' : 'woman';
        this.friendship = 0; // Nivel de amistad (-100 a 100)
        this.memory = {
            timesTalked: 0
            // Aquí podrás añadir misiones dadas, objetos entregados, etc.
        };
        // -----------------------------------

        // Lógica de movimiento pacífico
        this.speed = 1.2;
        this.targetX = x;
        this.targetY = y;
        this.moveTimer = 0;
        this.idleTimer = Math.random() * 100;

        this.mesh = new THREE.Group();
        this.mesh.scale.set(1.2, 1.2, 1.2);

        // Materiales similares al jugador, con ligeras variaciones
        const skinM = new THREE.MeshLambertMaterial({ color: 0xd7ccc8 });
        // Variación de ropa según género
        const shirtColor = this.gender === 'man' ? 0x4e342e : 0x8e24aa; 
        const shirtM = new THREE.MeshLambertMaterial({ color: shirtColor }); 
        const pantsM = new THREE.MeshLambertMaterial({ color: 0x263238 });

        // Torso
        const torso = new THREE.Mesh(new THREE.BoxGeometry(14, 16, 7), shirtM);
        torso.position.y = 22;
        torso.castShadow = true;
        this.mesh.add(torso);

        // Cabeza
        const head = new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), skinM);
        head.position.set(0, 14, 0);
        head.castShadow = true;
        torso.add(head);

        // Brazos estáticos simples para el NPC
        const armR = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), skinM);
        armR.position.set(9, -2, 0);
        armR.castShadow = true;
        torso.add(armR);

        const armL = new THREE.Mesh(new THREE.BoxGeometry(4, 16, 4), skinM);
        armL.position.set(-9, -2, 0);
        armL.castShadow = true;
        torso.add(armL);

        // Piernas separadas para poder animarlas al caminar
        this.legR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), pantsM);
        this.legR.position.set(4, -13.5, 0);
        this.legR.castShadow = true;
        torso.add(this.legR);

        this.legL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11, 5.5), pantsM);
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

        // Lógica de deambular por la aldea
        if (this.idleTimer > 0) {
            this.idleTimer--;
            if (this.idleTimer <= 0) {
                // Elegir nuevo destino cercano
                this.targetX = this.x + (Math.random() - 0.5) * 300;
                this.targetY = this.y + (Math.random() - 0.5) * 300;
            }
        } else {
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);

            if (dist > this.speed) {
                let moveX = (dx / dist) * this.speed;
                let moveY = (dy / dist) * this.speed;

                // Evitar caminar sobre el agua
                let terr = typeof getTerrainData === 'function' ? getTerrainData(this.x + moveX, this.y + moveY) : { elevation: 0 };
                
                if (terr.elevation >= 0) {
                    this.x += moveX;
                    this.y += moveY;
                    
                    // Rotar suavemente hacia donde camina
                    const targetRot = -Math.atan2(moveY, moveX) + Math.PI/2;
                    let diff = targetRot - this.mesh.rotation.y;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    this.mesh.rotation.y += diff * 0.1;

                    // Animación de caminar (balanceo de piernas)
                    this.moveTimer += 0.15;
                    this.legR.rotation.x = Math.sin(this.moveTimer) * 0.6;
                    this.legL.rotation.x = -Math.sin(this.moveTimer) * 0.6;
                } else {
                    // Si toca agua, se detiene y busca otro lado
                    this.idleTimer = 80; 
                }
            } else {
                // Llegó al destino, descansar un rato
                this.idleTimer = 150 + Math.random() * 200;
                this.legR.rotation.x = 0;
                this.legL.rotation.x = 0;
            }
        }

        // Ajustar la altura al terreno constantemente
        let terrCurr = typeof getTerrainData === 'function' ? getTerrainData(this.x, this.y) : { elevation: 0 };
        this.mesh.position.set(this.x, terrCurr.elevation, this.y);
    }
}

// --- SISTEMA DE DIÁLOGO GLOBAL ---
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

    nameEl.innerText = `${title} (Amistad: ${npc.friendship})`;
    
    let greeting = "";
    if (npc.isSamurai) {
        if (npc.friendship >= 20) greeting = "Honor y gloria, amigo. Mi katana está a tu servicio.";
        else if (npc.friendship <= -10) greeting = "Vete, indigno. No deshonres estas tierras.";
        else if (npc.memory.timesTalked === 0) greeting = "Saludos, viajero. Mantén la paz en este dojo.";
        else greeting = "¿Buscas el camino de la espada?";
    } else {
        if (npc.friendship >= 20) {
            greeting = npc.gender === 'man' ? "¡Amigo mío! Qué bueno verte por aquí otra vez." : "¡Hola! Me alegra mucho verte de nuevo.";
        } else if (npc.friendship <= -10) {
            greeting = npc.gender === 'man' ? "¿Qué quieres ahora? Déjame en paz." : "No tengo ganas de hablar contigo, vete.";
        } else {
            if (npc.memory.timesTalked === 0) {
                greeting = npc.gender === 'man' ? "Hola, forastero. No te había visto por aquí." : "Saludos, viajero. Ten cuidado ahí fuera.";
            } else {
                greeting = npc.gender === 'man' ? "¿Necesitas algo?" : "Dime, ¿en qué te puedo ayudar?";
            }
        }
    }
    
    textEl.innerText = greeting;
    choicesEl.innerHTML = '';
    
    createDialogueChoice(choicesEl, "¡Hola! ¿Qué tal el día? (+ Amistad)", () => endConversation(npc, 5));
    createDialogueChoice(choicesEl, "Solo pasaba por aquí. (= Amistad)", () => endConversation(npc, 0));
    createDialogueChoice(choicesEl, "Aparta de mi camino, estorbo. (- Amistad)", () => endConversation(npc, -10));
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
    npc.memory.timesTalked++;
    
    const overlay = document.getElementById('dialogueOverlay');
    if(overlay) overlay.style.display = 'none';
    
    currentConversingNPC = null;
    isPaused = false;
}