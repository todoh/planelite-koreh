// planelite lite/setup.js

let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

// --- CONFIGURACIÓN PRINCIPAL DE CANVAS 2D ---
const canvas = document.createElement('canvas');
canvas.id = 'gameCanvas';
canvas.width = canvasWidth;
canvas.height = canvasHeight;
canvas.style.position = 'absolute';
canvas.style.zIndex = '2'; 
document.body.appendChild(canvas);

// Abriendo la función del canvas
const ctx = canvas.getContext('2d', { alpha: false });

// --- MOCK / FALSO ENTORNO 3D ---
const scene = {
    add: function() {},
    remove: function() {},
    background: null
};
const camera = { aspect: 1, updateProjectionMatrix: function(){} };
const renderer = { 
    setSize: function(){}, 
    domElement: { id: '', style: {} } 
};
const textureLoader = { load: function() { return {}; } };

// --- Variables de Estado Global ---
let isPaused = false;
let targetPos = null;
let screenMousePos = {x: canvasWidth/2, y: canvasHeight/2};
let zoom = 1.0;
let targetZoom = 1.0; 

let isFirstPerson = false;
const camera2D = { x: 0, y: 0 };

function resizeCanvas() {
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
}
window.addEventListener('resize', resizeCanvas);

const CHUNK_SIZE = 2000;
const loadedChunks = {}; 
const worldEntities = []; 

let keys = { w: false, a: false, s: false, d: false };

// --- SISTEMA DE CARGA DE RECURSOS SVG (2D) CON RASTERIZACIÓN GLOBAL ---
// Reemplazamos el objeto Assets global por un Proxy que automáticamente
// convierte cualquier SVG asignado en un Canvas renderizado estático.
// Esto soluciona los problemas de rendimiento masivos (caídas de FPS)
// sin tener que modificar cada archivo individual del juego.
window.Assets = new Proxy({}, {
    set: function(target, prop, value) {
        if (value instanceof HTMLImageElement) {
            const cachedCanvas = document.createElement('canvas');
            cachedCanvas.complete = false;
            
            const img = new Image();
            
            Object.defineProperty(cachedCanvas, 'src', {
                set: function(srcStr) {
                    img.onload = () => {
                        let w = 256, h = 256; // Tamaño por defecto seguro
                        try {
                            const svgData = decodeURIComponent(srcStr.split(',')[1] || '');
                            const vb = svgData.match(/viewBox="[^\"]*\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)"/);
                            const wMatch = svgData.match(/width="(\d+)"/);
                            const hMatch = svgData.match(/height="(\d+)"/);
                            
                            if (vb) { w = parseFloat(vb[1]); h = parseFloat(vb[2]); }
                            else if (wMatch && hMatch) { w = parseInt(wMatch[1]); h = parseInt(hMatch[1]); }
                        } catch(e) {}
                        
                        // Escala x2 para que se vea nítido y sin pixelar
                        cachedCanvas.width = w * 2;
                        cachedCanvas.height = h * 2;
                        
                        // Abriendo la función del canvas
                        const cacheCtx = cachedCanvas.getContext('2d', { alpha: true });
                        cacheCtx.drawImage(img, 0, 0, cachedCanvas.width, cachedCanvas.height);
                        cachedCanvas.complete = true;
                    };
                    img.src = srcStr;
                },
                get: function() { return img.src; }
            });
            
            target[prop] = cachedCanvas;
            return true;
        }
        
        target[prop] = value;
        return true;
    }
});

// Inicialización de recursos de setup (El Proxy hará la magia automáticamente)
Assets.player = new Image();
Assets.tree = new Image();
Assets.rock = new Image();
Assets.sapling = new Image();

const playerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
    <ellipse cx="20" cy="36" rx="12" ry="4" fill="rgba(0,0,0,0.3)"/>
    <rect x="14" y="24" width="4" height="12" fill="#2c3e50"/>
    <rect x="22" y="24" width="4" height="12" fill="#2c3e50"/>
    <rect x="12" y="14" width="16" height="14" rx="4" fill="#8e44ad"/>
    <circle cx="20" cy="10" r="8" fill="#ffccb6"/>
</svg>`;
Assets.player.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(playerSvg);

const treeSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="275" viewBox="0 0 200 275">
    <ellipse cx="100" cy="267" rx="60" ry="12" fill="rgba(0,0,0,0.25)"/>
    <path d="M 85 267 Q 100 275 115 267 L 110 140 Q 100 135 90 140 Z" fill="#4E342E"/>
    <path d="M 85 267 Q 92 270 100 267 L 100 140 Q 92 137 92 140 Z" fill="#3E2723"/>
    <path d="M 100 267 Q 108 270 115 267 L 110 140 Q 110 137 100 140 Z" fill="#5D4037"/>
    <path d="M 25 180 Q -5 150 30 110 Q 15 70 65 55 Q 90 15 130 50 Q 185 70 180 125 Q 205 170 155 195 Q 105 220 25 180 Z" fill="#1B5E20"/>
    <path d="M 45 165 Q 25 135 50 110 Q 40 85 70 75 Q 95 40 125 65 Q 170 90 160 130 Q 180 160 145 175 Q 115 185 45 165 Z" fill="#2E7D32"/>
    <path d="M 70 140 Q 60 120 75 105 Q 70 85 95 80 Q 105 60 130 80 Q 155 105 150 135 Q 160 155 130 160 Q 105 165 70 140 Z" fill="#388E3C"/>
    <circle cx="60" cy="135" r="7" fill="#4CAF50" opacity="0.3"/>
    <circle cx="125" cy="90" r="10" fill="#4CAF50" opacity="0.3"/>
    <circle cx="100" cy="175" r="5" fill="#4CAF50" opacity="0.3"/>
</svg>`;
Assets.tree.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(treeSvg);

const rockSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
    <ellipse cx="40" cy="70" rx="30" ry="8" fill="rgba(0,0,0,0.3)"/>
    <path d="M 15 65 L 25 30 L 50 20 L 70 40 L 65 65 Z" fill="#7F8C8D"/>
    <path d="M 15 65 L 25 30 L 40 45 L 35 65 Z" fill="#606B6C"/>
    <path d="M 50 20 L 70 40 L 55 50 L 40 35 Z" fill="#95A5A6"/>
    <polygon points="25,30 40,35 50,20" fill="#BDC3C7"/>
</svg>`;
Assets.rock.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(rockSvg);

// Mock temporal de materiales para evitar errores en las instanciaciones que aún existan
window.Assets3D = {
    playerMat: {},
    treeMat: {},
    rockMat: {}
};