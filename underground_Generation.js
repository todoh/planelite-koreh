// planelite lite/underground_Generation.js

function initUndergroundArea(px, py) {
    let gx = Math.floor(px / 40);
    let gy = Math.floor(py / 40);
    
    // Despejar zona segura 3x3 en el spawn point
    for(let i = -1; i <= 1; i++) {
        for(let j = -1; j <= 1; j++) {
            caveGrid[`${gx+i},${gy+j}`] = 'cleared';
        }
    }
    
    // Crear borde sólido 5x5
    for(let i = -2; i <= 2; i++) {
        for(let j = -2; j <= 2; j++) {
            let key = `${gx+i},${gy+j}`;
            if (!caveGrid[key]) {
                caveGrid[key] = 'wall';
                worldEntities.push(new CaveWall(gx+i, gy+j));
            }
        }
    }
    
    // Asegurarse de que exista la salida de vuelta
    let exitExists = worldEntities.find(e => e.type === 'structure' && e.plane === 'underground' && Math.hypot(e.x - px, e.y - py) < 20);
    if(!exitExists) {
        worldEntities.push(new CaveExit(px, py));
    }
}

function expandCave(gx, gy) {
    const neighbors = [[0,1], [0,-1], [1,0], [-1,0]];
    for(let n of neighbors) {
        let nx = gx + n[0];
        let ny = gy + n[1];
        let key = `${nx},${ny}`;
        
        if (!caveGrid[key]) {
            caveGrid[key] = 'wall';
            worldEntities.push(new CaveWall(nx, ny));
        }
    }
}