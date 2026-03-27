// planelite lite/terrain.js

// --- GENERADOR DE RUIDO PROCEDURAL (Value Noise) ---
// Array precalculado para el ruido (pseudoaleatorio consistente)
const MAX_VERTICES = 256;
const r = [];
for (let i = 0; i < MAX_VERTICES; i++) {
    r.push(Math.random());
}

function getNoise(x, y, scale) {
    let sx = x / scale;
    let sy = y / scale;
    
    let xi = Math.floor(sx);
    let yi = Math.floor(sy);
    let xf = sx - xi;
    let yf = sy - yi;
    
    // Curva de suavizado (Smoothstep)
    let u = xf * xf * (3.0 - 2.0 * xf);
    let v = yf * yf * (3.0 - 2.0 * yf);
    
    // Índices hasheados
    let idx00 = (xi + yi * 57) & 255;
    let idx10 = (xi + 1 + yi * 57) & 255;
    let idx01 = (xi + (yi + 1) * 57) & 255;
    let idx11 = (xi + 1 + (yi + 1) * 57) & 255;
    
    let n00 = r[idx00];
    let n10 = r[idx10];
    let n01 = r[idx01];
    let n11 = r[idx11];
    
    let nx0 = n00 * (1 - u) + n10 * u;
    let nx1 = n01 * (1 - u) + n11 * u;
    
    return nx0 * (1 - v) + nx1 * v;
}

// --- DICCIONARIO DE BIOMAS ---
const BIOMES = {
    DESIERTO: { name: 'Desierto', color: '#e6cc80', patternType: 'sand', color3D: 0xe6cc80 },
    TUNDRA: { name: 'Tundra', color: '#dbe9f4', patternType: 'snow', color3D: 0xdbe9f4 },
    PANTANO: { name: 'Pantano', color: '#2b3f24', patternType: 'swamp', color3D: 0x2b3f24 },
    LLANURA: { name: 'Llanura', color: '#78c253', patternType: 'grass', color3D: 0x78c253 },
    BOSQUE_MEDITERRANEO: { name: 'Bosque Mediterraneo', color: '#8a9a5b', patternType: 'grass', color3D: 0x8a9a5b },
    BOSQUE_JAPONES: { name: 'Bosque Japones', color: '#ffb7c5', patternType: 'sakura', color3D: 0xffb7c5 },
    MONTE: { name: 'Monte', color: '#808080', patternType: 'rock', color3D: 0x808080 } 
};

// --- GENERADOR DE TEXTURAS ULTRA REALISTAS (SEAMLESS / SIN COSTURAS) ---
const BiomePatterns = {};
let patternsInitialized = false;

// Función mágica para garantizar que cualquier cosa dibujada en los bordes continúe en el lado opuesto
function createSeamlessLayer(ctx, size, count, generatorFn, drawFn) {
    let elements = [];
    for(let i = 0; i < count; i++) {
        elements.push(generatorFn());
    }
    // Proyectamos el mismo dibujo 9 veces alrededor para que los bordes encajen milimétricamente
    for (let ox of [-size, 0, size]) {
        for (let oy of [-size, 0, size]) {
            ctx.save();
            ctx.translate(ox, oy);
            for(let el of elements) {
                drawFn(ctx, el);
            }
            ctx.restore();
        }
    }
}

function createBiomePattern(name, baseHex, type) {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size; 
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // 1. Color Base
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);

    // 2. Ruido Fractal Base Orgánico (Profundidad para todos los biomas)
    createSeamlessLayer(ctx, size, 150, 
        () => ({ x: Math.random()*size, y: Math.random()*size, r: Math.random()*50+10, c: Math.random()>0.5?'rgba(0,0,0,0.03)':'rgba(255,255,255,0.03)' }),
        (context, el) => {
            context.fillStyle = el.c;
            context.beginPath(); context.arc(el.x, el.y, el.r, 0, Math.PI*2); context.fill();
        }
    );

    // 3. Detalles Específicos por Bioma
    if (type === 'grass') {
        createSeamlessLayer(ctx, size, 200, 
            () => ({ x: Math.random()*size, y: Math.random()*size, r: Math.random()*25+5 }),
            (context, el) => {
                context.fillStyle = 'rgba(60, 40, 20, 0.08)';
                context.beginPath(); context.arc(el.x, el.y, el.r, 0, Math.PI*2); context.fill();
            }
        );
        createSeamlessLayer(ctx, size, 6000, 
            () => ({ x: Math.random()*size, y: Math.random()*size, cx: (Math.random()*12-6), cy: -10, ex: (Math.random()*20-10), ey: -15-Math.random()*10, c: Math.random()>0.5?'rgba(30, 80, 20, 0.25)':'rgba(100, 180, 50, 0.35)', w: Math.random()*1.5+0.5 }),
            (context, el) => {
                context.strokeStyle = el.c; context.lineWidth = el.w;
                context.beginPath(); context.moveTo(el.x, el.y); context.quadraticCurveTo(el.x+el.cx, el.y+el.cy, el.x+el.ex, el.y+el.ey); context.stroke();
            }
        );
    } 
    else if (type === 'sakura') {
        createSeamlessLayer(ctx, size, 4000, 
            () => ({ x: Math.random()*size, y: Math.random()*size, cx: 5, cy: -5, ex: Math.random()*12, ey: -12, c: Math.random()>0.5?'rgba(200, 100, 120, 0.2)':'rgba(255, 200, 210, 0.3)', w: Math.random()*1.5+0.5 }),
            (context, el) => {
                context.strokeStyle = el.c; context.lineWidth = el.w;
                context.beginPath(); context.moveTo(el.x, el.y); context.quadraticCurveTo(el.x+el.cx, el.y+el.cy, el.x+el.ex, el.y+el.ey); context.stroke();
            }
        );
        createSeamlessLayer(ctx, size, 800, 
            () => ({ x: Math.random()*size, y: Math.random()*size, rx: Math.random()*5+2, ry: Math.random()*2.5+1, rot: Math.random()*Math.PI, c: Math.random()>0.5?'rgba(255, 183, 197, 0.8)':'rgba(255, 158, 181, 0.8)' }),
            (context, el) => {
                context.fillStyle = el.c;
                context.beginPath(); context.ellipse(el.x, el.y, el.rx, el.ry, el.rot, 0, Math.PI*2); context.fill();
            }
        );
    }
    else if (type === 'sand') {
        createSeamlessLayer(ctx, size, 35, 
            () => ({ 
                y: Math.random() * size, 
                amp: Math.random() * 10 + 5, 
                freq: Math.random() * 0.02 + 0.01,
                thick: Math.random() * 15 + 10,
                alpha: Math.random() * 0.03 + 0.01,
                phase: Math.random() * Math.PI * 2
            }),
            (context, el) => {
                context.beginPath();
                for (let x = 0; x <= size; x += 15) {
                    let yPos = el.y + Math.sin(x * el.freq + el.phase) * el.amp;
                    if (x === 0) context.moveTo(x, yPos);
                    else context.lineTo(x, yPos);
                }
                context.lineWidth = el.thick;
                context.strokeStyle = `rgba(0,0,0,${el.alpha})`;
                context.stroke();

                context.beginPath();
                for (let x = 0; x <= size; x += 15) {
                    let yPos = el.y + Math.sin(x * el.freq + el.phase) * el.amp - (el.thick * 0.3);
                    if (x === 0) context.moveTo(x, yPos);
                    else context.lineTo(x, yPos);
                }
                context.lineWidth = el.thick * 0.6;
                context.strokeStyle = `rgba(255,255,255,${el.alpha * 1.5})`;
                context.stroke();
            }
        );
        createSeamlessLayer(ctx, size, 25000, 
            () => ({ x: Math.random()*size, y: Math.random()*size, s: Math.random()*2, c: Math.random()>0.5?'rgba(139,69,19,0.06)':'rgba(255,255,255,0.1)' }),
            (context, el) => {
                context.fillStyle = el.c; context.fillRect(el.x, el.y, el.s, el.s);
            }
        );
    } 
    else if (type === 'snow') {
        createSeamlessLayer(ctx, size, 50, 
            () => ({ x: Math.random()*size, y: Math.random()*size, r: Math.random()*70+20 }),
            (context, el) => {
                context.fillStyle = 'rgba(180, 200, 230, 0.15)';
                context.beginPath(); context.arc(el.x, el.y, el.r, 0, Math.PI*2); context.fill();
            }
        );
        createSeamlessLayer(ctx, size, 5000, 
            () => ({ x: Math.random()*size, y: Math.random()*size, s: Math.random()*2.5+0.5, c: Math.random()>0.8?'rgba(255,255,255,0.9)':'rgba(200,220,255,0.4)' }),
            (context, el) => {
                context.fillStyle = el.c;
                context.beginPath(); context.arc(el.x, el.y, el.s, 0, Math.PI*2); context.fill();
            }
        );
    } 
    else if (type === 'rock') {
        createSeamlessLayer(ctx, size, 10000, 
            () => ({ x: Math.random()*size, y: Math.random()*size, s: Math.random()*6+2, c: Math.random()>0.5?'rgba(0,0,0,0.2)':'rgba(255,255,255,0.15)' }),
            (context, el) => {
                context.fillStyle = el.c; context.fillRect(el.x, el.y, el.s, el.s);
            }
        );
        createSeamlessLayer(ctx, size, 50, 
            () => ({ x: Math.random()*size, y: Math.random()*size, ex: Math.random()*40-20, ey: Math.random()*40-20, w: Math.random()*2 }),
            (context, el) => {
                context.strokeStyle = 'rgba(0,0,0,0.4)'; context.lineWidth = el.w;
                context.beginPath(); context.moveTo(el.x, el.y); context.lineTo(el.x+el.ex, el.y+el.ey); context.stroke();
            }
        );
    } 
    else if (type === 'swamp') {
        createSeamlessLayer(ctx, size, 6000, 
            () => ({ x: Math.random()*size, y: Math.random()*size, r: Math.random()*12+2, c: Math.random()>0.5?'rgba(20, 30, 10, 0.5)':'rgba(40, 50, 20, 0.3)' }),
            (context, el) => {
                context.fillStyle = el.c;
                context.beginPath(); context.arc(el.x, el.y, el.r, 0, Math.PI*2); context.fill();
            }
        );
        createSeamlessLayer(ctx, size, 60, 
            () => ({ x: Math.random()*size, y: Math.random()*size, rx: Math.random()*25+10, ry: Math.random()*15+5, rot: Math.random()*Math.PI }),
            (context, el) => {
                context.fillStyle = 'rgba(10, 15, 5, 0.6)';
                context.beginPath(); context.ellipse(el.x, el.y, el.rx, el.ry, el.rot, 0, Math.PI*2); context.fill();
            }
        );
    }

    return canvas;
}

function initBiomePatterns(mainCtx) {
    for (const key in BIOMES) {
        const b = BIOMES[key];
        const offCanvas = createBiomePattern(b.name, b.color, b.patternType);
        BiomePatterns[b.name] = mainCtx.createPattern(offCanvas, 'repeat');
    }
    patternsInitialized = true;
}

// --- CACHÉ DE TERRENO OPTIMIZADO ---
const terrainCache = new Map();

function getTerrainData(x, y) {
    // Elevación principal
    let e = getNoise(x, y, 3000) * 0.6 + getNoise(x, y, 1000) * 0.4;
    
    // Mapas de Temperatura y Humedad
    let temp = getNoise(x + 5000, y + 5000, 4000);
    let moist = getNoise(x - 5000, y - 5000, 4000);
    
    let elevationHeight = 0;
    let biome = BIOMES.LLANURA;

    // Lógica de asignación
    if (e > 0.75) {
        biome = BIOMES.MONTE;
        elevationHeight = (e - 0.75) * 600; 
    } else if (temp > 0.6) {
        if (moist < 0.4) biome = BIOMES.DESIERTO;
        else if (moist > 0.6) biome = BIOMES.PANTANO;
        else biome = BIOMES.LLANURA;
    } else if (temp < 0.4) {
        if (moist < 0.45) biome = BIOMES.TUNDRA;
        else biome = BIOMES.BOSQUE_JAPONES; 
    } else {
        if (moist < 0.4) biome = BIOMES.BOSQUE_MEDITERRANEO;
        else biome = BIOMES.LLANURA;
    }

    return {
        elevation: elevationHeight,
        biome: biome,
        temp: temp,
        moist: moist
    };
}

// Función wrapper que usa el Map para evitar recálculos
function getCachedTerrainData(x, y) {
    const key = `${Math.floor(x)}_${Math.floor(y)}`;
    if (terrainCache.has(key)) return terrainCache.get(key);
    
    const data = getTerrainData(x, y);
    terrainCache.set(key, data);
    return data;
}

// --- RENDERIZADO 2D (SÚPER RÁPIDO CON FILLRECT) ---
function drawTerrain(ctx) {
    if (!patternsInitialized) {
        initBiomePatterns(ctx);
    }

    const gridSize = 100;
    const marginX = (canvasWidth / zoom) * 0.8; 
    const marginY = (canvasHeight / zoom) * 1.2; 

    const startX = Math.floor((camera2D.x - (canvasWidth / 2) / zoom - marginX) / gridSize) * gridSize;
    const endX = startX + (canvasWidth / zoom) + marginX * 2 + gridSize;
    
    const startY = Math.floor((camera2D.y - (canvasHeight / 2) / zoom - marginY) / gridSize) * gridSize;
    const endY = startY + (canvasHeight / zoom) + marginY * 2 + gridSize;

    for (let x = startX; x <= endX; x += gridSize) {
        for (let y = startY; y <= endY; y += gridSize) {
            // Usar la versión en caché
            let data = getCachedTerrainData(x + gridSize / 2, y + gridSize / 2);
            
            ctx.fillStyle = BiomePatterns[data.biome.name] || data.biome.color;
            
            // OPTIMIZACIÓN: Remplazar ctx.arc por ctx.fillRect. 
            // Añadimos +2 a la dimensión para garantizar un ligero solape y evitar líneas/costuras blancas.
            ctx.fillRect(x - 1, y - 1, gridSize + 2, gridSize + 2);
            
            if (data.elevation > 0) {
                let alpha = Math.min(0.4, data.elevation / 800);
                ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
                ctx.fillRect(x - 1, y - 1, gridSize + 2, gridSize + 2);
            }
        }
    }
}