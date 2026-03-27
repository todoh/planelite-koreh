// planelite lite/foliageSystem_Builder.js

const FoliageImageCache = {};

function getFoliageImage(configName, type = 'bush') {
    const key = configName + '_' + type;
    if (FoliageImageCache[key]) return FoliageImageCache[key];

    const svgString = generateFoliageSVG(configName, type);
    
    // Creamos un canvas off-screen que actuará como nuestra "captura" (Rasterización)
    const canvas = document.createElement('canvas');
    canvas.width = 250; 
    canvas.height = 250;
    canvas.complete = false; 

    const img = new Image();
    img.onload = () => {
        // Abriendo la función del canvas para imprimir los vectores
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        canvas.complete = true; 
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);

    FoliageImageCache[key] = canvas;
    return canvas;
}

// Motor Procedural de SVG para Arbustos y Césped
function generateFoliageSVG(configName, type) {
    const cfg = FoliageConfigs[configName] || FoliageConfigs['bush_normal'];
    let paths = "";
    
    let seed = 54321;
    function random() {
        let x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    }

    let canvasW = 250;
    let canvasH = 250;

    if (type === 'bush') {
        let leaves = cfg.density;
        for(let i=0; i<leaves; i++) {
            let lx = (canvasW/2) + (random() - 0.5) * 120;
            let ly = (canvasH/2) + 20 + (random() - 0.5) * 80;
            let rot = random() * 360;
            let color = random() > 0.4 ? cfg.leafLight : cfg.leafDark;
            let leafSize = 15 + random() * 25;

            paths += `<path d="M ${lx} ${ly} Q ${lx+leafSize/2} ${ly-leafSize/2} ${lx+leafSize} ${ly} Q ${lx+leafSize/2} ${ly+leafSize/2} ${lx} ${ly} Z" fill="${color}" transform="rotate(${rot} ${lx} ${ly})" opacity="0.95" filter="url(#foliageTexture_${configName})"/>`;
        }

        if (cfg.hasBerries) {
            for(let i=0; i<15; i++) {
                let bx = (canvasW/2) + (random() - 0.5) * 100;
                let by = (canvasH/2) + 10 + (random() - 0.5) * 60;
                let r = 5 + random() * 3;
                paths += `<circle cx="${bx}" cy="${by}" r="${r}" fill="${cfg.berryColor}"/>`;
                paths += `<circle cx="${bx - r*0.3}" cy="${by - r*0.3}" r="${r*0.3}" fill="#ffffff" opacity="0.5"/>`;
            }
        }
    } else if (type === 'grass') {
        let blades = cfg.density;
        for(let i=0; i<blades; i++) {
            let gx = (canvasW/2) + (random() - 0.5) * 160;
            let gy = canvasH - 30 + (random() - 0.5) * 30;
            let height = (30 + random() * 50) * (cfg.heightMult || 1.0);
            let curve = (random() - 0.5) * 40;
            let color = random() > 0.5 ? cfg.bladeLight : cfg.bladeDark;
            
            paths += `<path d="M ${gx} ${gy} Q ${gx + curve/2} ${gy - height/2} ${gx + curve} ${gy - height} Q ${gx + curve/2 + 3} ${gy - height/2} ${gx+4} ${gy} Z" fill="${color}" filter="url(#foliageTexture_${configName})"/>`;
        }

        if (cfg.hasFlowers) {
            for(let i=0; i<12; i++) {
                let fx = (canvasW/2) + (random() - 0.5) * 140;
                let fy = canvasH - 50 - random() * 40;
                paths += `<circle cx="${fx}" cy="${fy}" r="4" fill="#ffffff"/>`;
                paths += `<circle cx="${fx}" cy="${fy}" r="2" fill="#f1c40f"/>`;
            }
        }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasW}" height="${canvasH}" viewBox="0 0 ${canvasW} ${canvasH}">
        <defs>
            <filter id="foliageTexture_${configName}">
                <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" result="noise"/>
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.35 0" in="noise" result="coloredNoise"/>
                <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture"/>
                <feBlend mode="multiply" in="texture" in2="SourceGraphic"/>
            </filter>
        </defs>
        
        <ellipse cx="${canvasW/2}" cy="${canvasH - 30}" rx="70" ry="15" fill="rgba(0,0,0,0.3)"/>
        
        <g id="foliageElements">${paths}</g>
    </svg>`;
}