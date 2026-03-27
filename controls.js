// planelite lite/controls.js

let lastClickTime = 0;
let lastKeyTime = 0;
let lastKeyPressed = '';

window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    
    let isMovementKey = false;
    if (e.code === 'KeyW') { keys.w = true; isMovementKey = true; }
    if (e.code === 'KeyA') { keys.a = true; isMovementKey = true; }
    if (e.code === 'KeyS') { keys.s = true; isMovementKey = true; }
    if (e.code === 'KeyD') { keys.d = true; isMovementKey = true; }

    // Detección de doble pulsación en teclas de movimiento
    if (isMovementKey) {
        let now = Date.now();
        if (now - lastKeyTime < 300 && lastKeyPressed === e.code) {
            player.isSprinting = true;
        }
        lastKeyPressed = e.code;
        lastKeyTime = now;
    }
});

window.addEventListener('keyup', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'KeyW') keys.w = false;
    if (e.code === 'KeyA') keys.a = false;
    if (e.code === 'KeyS') keys.s = false;
    if (e.code === 'KeyD') keys.d = false;
});

function getWorldPosition(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const xOnCanvas = clientX - rect.left;
    const yOnCanvas = clientY - rect.top;

    const worldX = ((xOnCanvas - canvasWidth / 2) / zoom) + camera2D.x;
    const worldY = (((yOnCanvas - canvasHeight / 2) / zoom) / 0.75) + camera2D.y;

    return { x: worldX, y: worldY };
}

function handleInteraction(e) {
    if (isPaused) return;

    if (e.target.closest('#inventoryBar') || e.target.closest('#healthOverlay') || e.target.closest('#dialogueOverlay')) {
        return; 
    }
    
    let clientX = e.clientX;
    let clientY = e.clientY;

    if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    }
    
    const worldPos = getWorldPosition(clientX, clientY);
    targetPos = worldPos;
}

window.addEventListener('mousemove', (e) => { 
    const rect = canvas.getBoundingClientRect();
    screenMousePos.x = e.clientX - rect.left;
    screenMousePos.y = e.clientY - rect.top;

    if(e.buttons === 1) {
        if (e.target.closest('#inventoryBar') || e.target.closest('#healthOverlay') || e.target.closest('#dialogueOverlay')) return;
        handleInteraction(e); 
    }
});

window.addEventListener('mousedown', (e) => {
    if (typeof isMinimapExpanded !== 'undefined' && isMinimapExpanded) return; 
    if (isPaused) return;
    
    if (e.target.closest('#inventoryBar') || e.target.closest('#healthOverlay') || e.target.closest('#dialogueOverlay')) {
        return; 
    }

    if (e.button === 2) {
        const worldPos = getWorldPosition(e.clientX, e.clientY);
        const currentP = typeof currentPlane !== 'undefined' ? currentPlane : 'surface';
        
        for (let i = worldEntities.length - 1; i >= 0; i--) {
            const ent = worldEntities[i];
            const entPlane = ent.plane || 'surface';
            
            // Ignorar entidades de otros planos para interactuar
            if (entPlane !== currentP) continue;

            if (ent.active && typeof ent.interact === 'function') {
                const dist = Math.hypot(ent.x - worldPos.x, ent.y - worldPos.y);
                const interactRadius = ent.size || 40; 
                
                if (dist < interactRadius) {
                    const distToPlayer = Math.hypot(ent.x - player.x, ent.y - player.y);
                    if (distToPlayer < 80) { 
                        ent.interact();
                    }
                    return; 
                }
            }
        }
    } else if (e.button === 0) {
        // Detección de doble click con el ratón
        let now = Date.now();
        if (now - lastClickTime < 300) {
            player.isSprinting = true;
        }
        lastClickTime = now;
        
        handleInteraction(e);
    }
});

window.addEventListener('touchstart', (e) => {
    if (e.target.closest('#inventoryBar') || e.target.closest('#healthOverlay') || e.target.closest('#dialogueOverlay')) return;
    
    // Detección de doble toque en pantalla
    let now = Date.now();
    if (now - lastClickTime < 300) {
        player.isSprinting = true;
    }
    lastClickTime = now;
    
    handleInteraction(e); 
}, {passive: false});

window.addEventListener('touchmove', (e) => { 
    if(e.touches && e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        screenMousePos.x = e.touches[0].clientX - rect.left;
        screenMousePos.y = e.touches[0].clientY - rect.top;
    }
    if (e.target.closest('#inventoryBar') || e.target.closest('#healthOverlay') || e.target.closest('#dialogueOverlay')) return;
    handleInteraction(e); 
}, {passive: false});

window.addEventListener('wheel', (e) => {
    if (isPaused) return;
    const zoomSpeed = 0.2; 
    if (e.deltaY < 0) {
        targetZoom = Math.min(targetZoom + 3.0, 3.0); 
    } else {
        targetZoom = Math.max(targetZoom - zoomSpeed, 0.85); 
    }
}, { passive: true });

document.body.addEventListener('dragover', (e) => {
    e.preventDefault(); 
});

document.body.addEventListener('drop', (e) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('itemId');
    
    if (e.target.closest('#inventoryBar')) return;
    
    if (itemId && player.inventory[itemId] > 0) {
        const worldPos = getWorldPosition(e.clientX, e.clientY);
        let spawned = false;
        
        if (itemId === 'seed_lemon' && typeof PlantedLemonTree !== 'undefined') {
            if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('PlantedLemonTree', worldPos.x, worldPos.y);
            else worldEntities.push(new PlantedLemonTree(worldPos.x, worldPos.y));
            spawned = true;
        } else if (itemId === 'seed_wheat' && typeof PlantedWheat !== 'undefined') {
            if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('PlantedWheat', worldPos.x, worldPos.y);
            else worldEntities.push(new PlantedWheat(worldPos.x, worldPos.y));
            spawned = true;
        } else if (itemId === 'seed_cannabis' && typeof PlantedCannabis !== 'undefined') {
            if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('PlantedCannabis', worldPos.x, worldPos.y);
            else worldEntities.push(new PlantedCannabis(worldPos.x, worldPos.y));
            spawned = true;
        } else if (itemId === 'hutItem' && typeof Hut !== 'undefined') {
            if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('Hut', worldPos.x, worldPos.y);
            else worldEntities.push(new Hut(worldPos.x, worldPos.y));
            spawned = true;
        } else if (itemId === 'bicycle' && typeof Bicycle !== 'undefined') {
            if (typeof spawnEntityNetworked === 'function') spawnEntityNetworked('Bicycle', worldPos.x, worldPos.y);
            else worldEntities.push(new Bicycle(worldPos.x, worldPos.y));
            spawned = true;
        }
        
        if (spawned) {
            player.inventory[itemId]--;
            updateUI();
        }
    }
});