// PLANELITE - KOREH/physics.js

// Función para comprobar colisiones entre rectángulos dinámicos y entidades sólidas del mundo
function checkCollision(nx, ny, checkSize) {
    const checkLeft = nx;
    const checkRight = nx + checkSize;
    const checkTop = ny;
    const checkBottom = ny + checkSize;

    // OPTIMIZACIÓN: Distancia de Broad-phase
    const cullDistance = 250; 

    // Iteramos directamente sobre las entidades del mundo
    for (let i = 0; i < worldEntities.length; i++) {
        const ent = worldEntities[i];
        
        // CRÍTICO: Comprobar que la entidad esté en el MISMO PLANO que el jugador
        const entPlane = ent.plane || 'surface';
        const currentP = typeof currentPlane !== 'undefined' ? currentPlane : 'surface';
        
        if (ent.active && ent.solid && entPlane === currentP) {
            
            // Broad-phase: Si la entidad está muy lejos del intento de movimiento, no hacemos la matemática pesada
            if (Math.abs(ent.x - nx) > cullDistance || Math.abs(ent.y - ny) > cullDistance) {
                continue;
            }
            
            // 1. Usar propiedades de colisión personalizadas si la entidad las tiene definidas
            let colWidth = ent.colWidth !== undefined ? ent.colWidth : ent.size;
            let colHeight = ent.colHeight !== undefined ? ent.colHeight : ent.size;
            
            // 2. Aplicar desplazamientos del centro si la entidad está dibujada hacia arriba (como la cabaña)
            let offsetX = ent.colOffsetX !== undefined ? ent.colOffsetX : (ent.colXOffset || 0);
            let offsetY = ent.colOffsetY !== undefined ? ent.colOffsetY : (ent.colYOffset || 0);
            
            // 3. Reglas por defecto del motor para entidades sin propiedades personalizadas
            if (ent.colWidth === undefined) {
                if (ent.type === 'tree' || ent.type === 'cactus') {
                    colWidth = ent.size * 0.25; 
                    colHeight = ent.size * 0.25;
                } else if (ent.type === 'rock') {
                    colWidth = ent.size * 0.7; 
                    colHeight = ent.size * 0.5;
                } else if (ent.type === 'hut') {
                    // Respaldo de seguridad específico para la cabaña
                    colWidth = ent.size * 0.8;
                    colHeight = ent.size * 0.3;
                    offsetY = -ent.size * 0.75;
                }
            }

            // Aplicamos el desplazamiento al centro real de la entidad
            const centerX = ent.x + offsetX;
            const centerY = ent.y + offsetY;

            const entLeft = centerX - colWidth / 2;
            const entRight = centerX + colWidth / 2;
            const entTop = centerY - colHeight / 2;
            const entBottom = centerY + colHeight / 2;

            if (checkLeft < entRight &&
                checkRight > entLeft &&
                checkTop < entBottom &&
                checkBottom > entTop) {
                return true; 
            }
        }
    }
    return false;
}