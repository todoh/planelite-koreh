// planelite lite/minimap.js

const minimapConfig = {
    size: 100,           
    worldRange: 2500,    
    
    // -- OPCIONES DE ZOOM (MODO EXPANDIDO) --
    defaultExpandedRange: 10000, 
    minZoomRange: 1000,          
    maxZoomRange: 50000,         
    zoomSpeed: 0.1,              

    resolution: 4,       
    playerColor: '#00ffff',      
    enemyColor: '#ff3333',       
    npcColor: '#33ff33',         
    structureColor: '#f1c40f',   
    treeColor: '#27ae60'         
};

let isMinimapExpanded = false; 
let isDraggingMap = false;
let lastMousePos = { x: 0, y: 0 };
let panOffset = { x: 0, y: 0 };
let currentRange = minimapConfig.defaultExpandedRange; 

const minimapCanvas = document.createElement('canvas');
minimapCanvas.id = 'minimapCanvas';
minimapCanvas.width = minimapConfig.size;
minimapCanvas.height = minimapConfig.size;
document.body.appendChild(minimapCanvas);
const mCtx = minimapCanvas.getContext('2d');

minimapCanvas.addEventListener('mousedown', (e) => {
    if (!isMinimapExpanded) {
        openMinimap();
    } else {
        isDraggingMap = true;
        lastMousePos = { x: e.clientX, y: e.clientY };
    }
});

minimapCanvas.addEventListener('wheel', (e) => {
    if (!isMinimapExpanded) return;
    
    e.preventDefault(); 
    const zoomDirection = e.deltaY > 0 ? 1 : -1;
    let factor = 1 + (zoomDirection * minimapConfig.zoomSpeed);
    let newRange = currentRange * factor;

    currentRange = Math.max(
        minimapConfig.minZoomRange, 
        Math.min(newRange, minimapConfig.maxZoomRange)
    );
}, { passive: false }); 

window.addEventListener('mousemove', (e) => {
    if (isDraggingMap && isMinimapExpanded) {
        const dx = e.clientX - lastMousePos.x;
        const dy = e.clientY - lastMousePos.y;
        
        const scale = currentRange / minimapCanvas.width;
        
        panOffset.x -= dx * scale;
        panOffset.y -= dy * scale;
        
        lastMousePos = { x: e.clientX, y: e.clientY };
    }
});

window.addEventListener('mouseup', () => {
    isDraggingMap = false;
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMinimapExpanded) {
        closeMinimap();
    }
});

function openMinimap() {
    isMinimapExpanded = true;
    minimapCanvas.classList.add('expanded');
    resizeMinimapInternal();
    panOffset = { x: 0, y: 0 };
    currentRange = minimapConfig.defaultExpandedRange; 
}

function closeMinimap() {
    isMinimapExpanded = false;
    minimapCanvas.classList.remove('expanded');
    minimapCanvas.width = minimapConfig.size;
    minimapCanvas.height = minimapConfig.size;
    panOffset = { x: 0, y: 0 };
}

function resizeMinimapInternal() {
    const rect = minimapCanvas.getBoundingClientRect();
    minimapCanvas.width = rect.width;
    minimapCanvas.height = rect.height;
}

function drawTacticalShape(ctx, x, y, type, size, color) {
    ctx.fillStyle = color;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.8)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    
    if (type === 'enemy') {
        ctx.moveTo(x, y - size - 1);
        ctx.lineTo(x + size + 1, y);
        ctx.lineTo(x, y + size + 1);
        ctx.lineTo(x - size - 1, y);
    } else if (type === 'structure') {
        ctx.rect(x - size, y - size, size * 2, size * 2);
    } else {
        ctx.arc(x, y, size, 0, Math.PI * 2);
    }
    
    ctx.fill();
    ctx.stroke();
}

function drawMinimap() {
    if (typeof isPaused !== 'undefined' && isPaused) return;
    if (typeof gameStarted !== 'undefined' && !gameStarted) return;

    const width = minimapCanvas.width;
    const height = minimapCanvas.height;
    
    const range = isMinimapExpanded ? currentRange : minimapConfig.worldRange;
    
    let res = 4;
    if (isMinimapExpanded) {
        res = currentRange > 20000 ? 12 : (currentRange > 10000 ? 8 : 4); 
    }

    const centerX = player.x + panOffset.x;
    const centerY = player.y + panOffset.y;

    mCtx.clearRect(0, 0, width, height);
    mCtx.save();
    
    if (!isMinimapExpanded) {
        mCtx.beginPath();
        mCtx.arc(width/2, height/2, width/2 - 2, 0, Math.PI * 2);
        mCtx.clip();
    }

    // 1. Renderizar Terreno (Corregido para coincidir exactamente con el juego)
    const gridSize = 100;
    for (let x = 0; x < width; x += res) {
        for (let y = 0; y < height; y += res) {
            const worldX = centerX + ((x / width) - 0.5) * range;
            const worldY = centerY + ((y / height) - 0.5) * range;

            // Anclamos las coordenadas del minimapa a la cuadrícula de 100x100 del juego real
            const snappedX = Math.floor(worldX / gridSize) * gridSize + (gridSize / 2);
            const snappedY = Math.floor(worldY / gridSize) * gridSize + (gridSize / 2);

            // Usamos la misma caché que el motor de renderizado principal
            const data = typeof getCachedTerrainData === 'function' ? getCachedTerrainData(snappedX, snappedY) : null;
            if (data) {
                mCtx.fillStyle = data.biome.color;
                mCtx.fillRect(x, y, res, res);
            }
        }
    }

    // Viñeta oscura
    const gradient = mCtx.createRadialGradient(width/2, height/2, width*0.1, width/2, height/2, width*0.7);
    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(1, "rgba(0,0,0,0.4)");
    mCtx.fillStyle = gradient;
    mCtx.fillRect(0, 0, width, height);

    // 2. Elementos de UI Táctica
    if (isMinimapExpanded) {
        mCtx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        mCtx.lineWidth = 1;
        mCtx.beginPath();
        mCtx.arc(width/2, height/2, width * 0.25, 0, Math.PI*2);
        mCtx.arc(width/2, height/2, width * 0.5, 0, Math.PI*2);
        mCtx.stroke();
        
        mCtx.beginPath();
        mCtx.moveTo(width/2, 0); mCtx.lineTo(width/2, height);
        mCtx.moveTo(0, height/2); mCtx.lineTo(width, height/2);
        mCtx.stroke();
    } else {
        const time = Date.now();
        const scanAngle = (time / 800) % (Math.PI * 2);
        
        mCtx.save();
        mCtx.translate(width/2, height/2);
        mCtx.rotate(scanAngle);
        mCtx.beginPath();
        mCtx.moveTo(0, 0);
        mCtx.arc(0, 0, width, 0, 0.3); 
        mCtx.fillStyle = "rgba(100, 255, 150, 0.15)";
        mCtx.fill();
        mCtx.beginPath();
        mCtx.moveTo(0,0);
        mCtx.lineTo(width, 0);
        mCtx.strokeStyle = "rgba(100, 255, 150, 0.5)";
        mCtx.lineWidth = 2;
        mCtx.stroke();
        mCtx.restore();
    }

    // 3. Renderizar Entidades
    if (typeof worldEntities !== 'undefined') {
        for (let i = 0; i < worldEntities.length; i++) {
            const ent = worldEntities[i];
            if (!ent.active) continue;

            const relX = ((ent.x - centerX) / range) * width + (width / 2);
            const relY = ((ent.y - centerY) / range) * height + (height / 2);

            if (relX >= -10 && relX <= width + 10 && relY >= -10 && relY <= height + 10) {
                let size = isMinimapExpanded ? 4 : 3;
                if (isMinimapExpanded && currentRange > 25000) size = 2;

                if (ent.type === 'enemy') {
                    drawTacticalShape(mCtx, relX, relY, 'enemy', size + 1, minimapConfig.enemyColor);
                } else if (ent.type === 'structure') {
                    drawTacticalShape(mCtx, relX, relY, 'structure', size + 1, minimapConfig.structureColor);
                } else if (ent.type === 'npc') {
                    drawTacticalShape(mCtx, relX, relY, 'npc', size, minimapConfig.npcColor);
                } else if (ent.type === 'tree') {
                    drawTacticalShape(mCtx, relX, relY, 'tree', size - 0.5, minimapConfig.treeColor);
                }
            }
        }
    }

    // 4. Dibujar Jugador
    const pRelX = ((player.x - centerX) / range) * width + (width / 2);
    const pRelY = ((player.y - centerY) / range) * height + (height / 2);
    
    if (pRelX >= 0 && pRelX <= width && pRelY >= 0 && pRelY <= height) {
        const time = Date.now();
        const pulseSize = (Math.sin(time / 150) + 1) * (isMinimapExpanded ? 2 : 1.5);
        const baseSize = isMinimapExpanded ? 5 : 4;

        mCtx.beginPath();
        mCtx.arc(pRelX, pRelY, baseSize + pulseSize + 2, 0, Math.PI * 2);
        mCtx.fillStyle = `rgba(0, 255, 255, ${0.4 - (pulseSize * 0.1)})`;
        mCtx.fill();

        mCtx.beginPath();
        mCtx.arc(pRelX, pRelY, baseSize, 0, Math.PI * 2);
        mCtx.fillStyle = minimapConfig.playerColor;
        mCtx.fill();
        mCtx.lineWidth = 1.5;
        mCtx.strokeStyle = '#000';
        mCtx.stroke();
    }

    // 5. Brújula
    if (!isMinimapExpanded) {
        mCtx.fillStyle = "rgba(255, 255, 255, 0.8)";
        mCtx.font = "bold 11px sans-serif";
        mCtx.textAlign = "center";
        mCtx.textBaseline = "middle";
        mCtx.shadowColor = "black";
        mCtx.shadowBlur = 4;
        mCtx.fillText("N", width/2, 10);
        mCtx.fillText("S", width/2, height - 10);
        mCtx.fillText("E", width - 10, height/2);
        mCtx.fillText("O", 10, height/2);
        mCtx.shadowBlur = 0; 
    }

    mCtx.restore();

    // 6. UI de ayuda en modo expandido
    if (isMinimapExpanded) {
        mCtx.fillStyle = "rgba(0, 0, 0, 0.6)";
        mCtx.fillRect(0, height - 30, width, 30);
        
        mCtx.fillStyle = "rgba(255,255,255,0.9)";
        mCtx.font = "bold 13px sans-serif";
        mCtx.textAlign = "center";
        mCtx.textBaseline = "middle";
        mCtx.fillText("Rueda: Zoom  |  Arrastrar: Mover Mapa  |  ESC: Cerrar Mapa", width/2, height - 15);
        
        mCtx.textAlign = "left";
        mCtx.fillStyle = "#00ffff";
        mCtx.fillText(`ZOOM: ${Math.round(currentRange)}m`, 15, 25);
        mCtx.fillStyle = "#fff";
        mCtx.fillText(`COORD: X:${Math.round(player.x)} Y:${Math.round(player.y)}`, 15, 45);
    }
}

window.addEventListener('mousedown', (e) => {
    if (isMinimapExpanded && e.target.id === 'gameCanvas') {
        closeMinimap();
    }
});