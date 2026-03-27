// planelite lite/engine.js

let lastFrameTime = 0;
let frameCount = 0;
let currentFps = 0;
let isDebugVisible = false;

window.addEventListener('keydown', (e) => {
    if (e.code === 'F1') {
        e.preventDefault();
        isDebugVisible = !isDebugVisible;
        const overlay = document.getElementById('debugOverlay');
        if (overlay) overlay.style.display = isDebugVisible ? 'block' : 'none';
    }
});

function gameLoop(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    frameCount++;
    if (timestamp - lastFrameTime >= 1000) {
        currentFps = frameCount;
        frameCount = 0;
        lastFrameTime = timestamp;
    }

    if (!isPaused && typeof gameStarted !== 'undefined' && gameStarted) {
        update();
    }
    
    draw();
    
    if (isDebugVisible) updateDebugScreen();

    requestAnimationFrame(gameLoop);
}

function update() {
    zoom += (targetZoom - zoom) * 0.1;

    // Reducir el cooldown de cambio de plano
    if (typeof planeCooldown !== 'undefined' && planeCooldown > 0) {
        planeCooldown--;
    }

    if (typeof updateTime2D === 'function') {
        updateTime2D();
    }

    // Actualizar sistema de huellas
    if (typeof FootprintSystem !== 'undefined') {
        FootprintSystem.update();
    }

    if (player && player.update) player.update();

    // OPTIMIZACIÓN: Solo actualizamos entidades cercanas a la cámara/jugador
    const updateDistance = 1500; 

    for (let i = worldEntities.length - 1; i >= 0; i--) {
        const ent = worldEntities[i];
        if (!ent.active) {
            if (ent.remove) ent.remove();
            worldEntities.splice(i, 1); 
            continue;
        }
        
        // Culling de Plano: No actualizar lógicas de otros mapas/interiores
        const entPlane = ent.plane || 'surface';
        if (typeof currentPlane !== 'undefined' && entPlane !== currentPlane) {
            continue;
        }

        // Culling de distancia
        if (Math.abs(ent.x - player.x) < updateDistance && Math.abs(ent.y - player.y) < updateDistance) {
            if (ent.update) ent.update();
        }
    }

    camera2D.x += (player.x - camera2D.x) * 0.1;
    camera2D.y += (player.y - camera2D.y) * 0.1;
}

function draw() {
    if (!ctx) return;

    // Fondo diferente dependiendo del plano (superficie verde, interiores/cuevas negros)
    ctx.fillStyle = (typeof currentPlane !== 'undefined' && currentPlane === 'surface') ? '#78c253' : '#0a0a0a';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.save();
    ctx.translate(canvasWidth / 2, canvasHeight / 2);
    ctx.scale(zoom, zoom);
    ctx.scale(1, 0.75); 
    ctx.translate(-camera2D.x, -camera2D.y);

    if (typeof currentPlane !== 'undefined' && currentPlane === 'surface') {
        if (typeof drawTerrain === 'function') drawTerrain(ctx);
        
        // Dibujar huellas justo encima del terreno y debajo de las entidades
        if (typeof FootprintSystem !== 'undefined') FootprintSystem.draw(ctx);
    }

    // OPTIMIZACIÓN: Frustum Culling (Solo ordenar y dibujar lo que se ve)
    const marginX = (canvasWidth / zoom) * 0.8; 
    const marginY = (canvasHeight / zoom) * 1.2; 
    const minX = camera2D.x - (canvasWidth / 2) / zoom - marginX;
    const maxX = camera2D.x + (canvasWidth / 2) / zoom + marginX;
    const minY = camera2D.y - (canvasHeight / 2) / zoom - marginY;
    const maxY = camera2D.y + (canvasHeight / 2) / zoom + marginY;

    let visibleEntities = [];
    if (player) visibleEntities.push(player);

    for (let i = 0; i < worldEntities.length; i++) {
        const ent = worldEntities[i];
        const entPlane = ent.plane || 'surface';
        
        // Solo dibujar entidades del plano actual
        if (typeof currentPlane !== 'undefined' && entPlane === currentPlane) {
            if (ent.x >= minX && ent.x <= maxX && ent.y >= minY && ent.y <= maxY) {
                visibleEntities.push(ent);
            }
        }
    }

    // CRÍTICO: Ordenar para profundidad (Y) y respetando el zIndex (para suelos)
    visibleEntities.sort((a, b) => {
        const zA = a.zIndex || 0;
        const zB = b.zIndex || 0;
        if (zA !== zB) return zA - zB; // Si tienen zIndex distintos, gana el zIndex
        return a.y - b.y;              // Si no, gana la Y de toda la vida
    });

    for (let ent of visibleEntities) {
        if (!ent) continue;
        if (ent.draw) {
            ctx.save();
            ctx.translate(ent.x, ent.y);
            ctx.scale(1, 1 / 0.75); 
            ctx.translate(-ent.x, -ent.y);
            ent.draw(ctx);
            ctx.restore();
        } else {
            ctx.save();
            ctx.translate(ent.x, ent.y);
            ctx.scale(1, 1 / 0.75); 
            
            let s = ent.size || 30;
            if (ent.type === 'tree') {
                ctx.fillStyle = '#5d4037'; ctx.fillRect(-4, -10, 8, 10);
                ctx.fillStyle = '#27ae60'; ctx.beginPath(); ctx.arc(0, -20, s/2, 0, Math.PI*2); ctx.fill();
            } else {
                ctx.fillStyle = '#bdc3c7'; ctx.beginPath(); ctx.arc(0, -5, s/2, 0, Math.PI*2); ctx.fill();
            }
            ctx.restore();
        }
    }
    
    // DIBUJAR JUGADORES DEL SERVIDOR SOLO EN SUPERFICIE
    if (typeof drawMultiplayerPlayers === 'function' && typeof currentPlane !== 'undefined' && currentPlane === 'surface') {
        ctx.save();
        ctx.scale(1, 1 / 0.75); 
        drawMultiplayerPlayers(ctx);
        ctx.restore();
    }

    ctx.restore(); 

    // Luces 2D solo aplicables a la superficie
    if (typeof currentPlane !== 'undefined' && currentPlane === 'surface' && typeof drawLighting2D === 'function') {
        drawLighting2D(ctx, camera2D, zoom, canvasWidth, canvasHeight, player, worldEntities);
    }
    
    if (typeof drawMinimap === 'function') {
        drawMinimap();
    }
}

function updateDebugScreen() {
    const overlay = document.getElementById('debugOverlay');
    if (!overlay) return;

    let horaFormat = "00:00";
    if (typeof dayTime !== 'undefined') {
        let horasDecimales = dayTime * 24;
        let horas = Math.floor(horasDecimales);
        let minutos = Math.floor((horasDecimales - horas) * 60);
        horaFormat = `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;
    }

    let serverStatus = (typeof isMultiplayerActive !== 'undefined' && isMultiplayerActive) ? "CONECTADO A SERVIDOR" : "LOCAL";
    let pName = typeof currentPlane !== 'undefined' ? currentPlane : 'surface';

    let text = `PLANELITE 2D - Modo Debug\nEstado: ${serverStatus}\nFPS: ${currentFps}\nX: ${Math.floor(player.x)} | Y: ${Math.floor(player.y)}\nPlano: ${pName}\nHora Global: ${horaFormat}`;
    if (overlay.innerText !== text) overlay.innerText = text;
}

if (typeof showMainMenu === 'function' && typeof gameStarted !== 'undefined' && !gameStarted) {
    showMainMenu();
}

requestAnimationFrame(gameLoop);