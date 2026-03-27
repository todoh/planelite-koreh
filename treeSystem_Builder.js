// planelite lite/treeSystem_Builder.js

const TreeImageCache = {};

// Obtiene o genera la imagen SVG realista en caché para un tipo de árbol y estado
function getTreeImage(configName, state = 'ADULT') {
    const key = configName + '_' + state;
    if (TreeImageCache[key]) return TreeImageCache[key];

    // Generamos el código SVG en crudo
    const svgString = generateTreeSVG(configName, state);
    
    // Creamos un canvas off-screen que actuará como nuestra "captura" (Rasterización)
    const canvas = document.createElement('canvas');
    canvas.width = 450; 
    canvas.height = 550;
    canvas.complete = false; 

    const img = new Image();
    img.onload = () => {
        // Abriendo la función del canvas para imprimir los vectores
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        canvas.complete = true; 
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);

    TreeImageCache[key] = canvas;
    return canvas;
}

// Motor Procedural de SVG Hiperrealista
function generateTreeSVG(configName, state) {
    const cfg = TreeConfigs[configName] || TreeConfigs['oak'];
    let branchPaths = "";
    let leafPaths = "";
    let fruitPaths = "";
    let flowerPaths = "";

    let seed = 12345;
    function random() {
        let x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    }

    function drawBranch(x, y, length, angle, depth, maxDepth, width) {
        let x2 = x + Math.cos(angle) * length;
        let y2 = y + Math.sin(angle) * length;
        
        let curveX = x + (x2-x)*0.5 + (random()-0.5)*25;
        let curveY = y + (y2-y)*0.5;
        
        // Multiplicador masivo de grosor SOLO para el tronco principal (depth 0)
        let currentWidth = depth === 0 ? width * 1.8 : width;
        
        branchPaths += `<path d="M ${x} ${y} Q ${curveX} ${curveY} ${x2} ${y2}" stroke="url(#barkGrad_${configName})" stroke-width="${currentWidth}" stroke-linecap="round" fill="none" filter="url(#barkTexture_${configName})"/>`;

        // Raíces
        if (depth === 0) {
            for(let r=0; r<3; r++) {
                let rAngle = Math.PI/2 + (random() - 0.5) * 1.5; 
                let rLen = currentWidth * (1.2 + random());
                let rx = x + Math.cos(rAngle) * rLen;
                let ry = y + Math.sin(rAngle) * rLen;
                branchPaths += `<path d="M ${x} ${y} Q ${x + (rx-x)*0.5} ${y} ${rx} ${ry}" stroke="url(#barkGrad_${configName})" stroke-width="${currentWidth*0.5}" stroke-linecap="round" fill="none" filter="url(#barkTexture_${configName})"/>`;
            }
        }

        if (depth < maxDepth) {
            let branches = depth === 0 ? (cfg.branchCount.min + Math.floor(random()*(cfg.branchCount.max - cfg.branchCount.min))) : 2 + Math.floor(random()*2);
            for(let i=0; i<branches; i++) {
                let newAngle = angle + (random() - 0.5) * 1.6; 
                if (depth === 0) {
                    newAngle = -Math.PI/2 + (Math.PI/2 * ((i+1)/(branches+1)) - Math.PI/4) * 2.4;
                }
                let newLen = length * (0.65 + random()*0.2);
                let newWidth = width * 0.72; 
                drawBranch(x2, y2, newLen, newAngle, depth+1, maxDepth, newWidth);
            }
        } else {
            // Hojas
            let leaves = cfg.leafDensity * 18;
            for(let i=0; i<leaves; i++) {
                let lx = x2 + (random() - 0.5) * length * 2.2;
                let ly = y2 + (random() - 0.5) * length * 2.2;
                let rot = random() * 360;
                let color = random() > 0.4 ? cfg.leafLight : cfg.leafDark;
                let leafSize = cfg.leafSizeMult * (1.0 + random()*0.5) * 9;

                leafPaths += `<path d="M ${lx} ${ly} Q ${lx+leafSize/2} ${ly-leafSize/2} ${lx+leafSize} ${ly} Q ${lx+leafSize/2} ${ly+leafSize/2} ${lx} ${ly} Z" fill="${color}" transform="rotate(${rot} ${lx} ${ly})" opacity="0.95" filter="url(#leafTexture_${configName})"/>`;
            }

            // Flores
            if (state === 'FLOWERING' && cfg.hasFlowers) {
                if (random() > 0.5) { 
                    let fx = x2 + (random() - 0.5) * length * 1.5;
                    let fy = y2 + (random() - 0.5) * length * 1.5;
                    let fSize = cfg.leafSizeMult * 3.0;
                    
                    flowerPaths += `<path d="M ${fx} ${fy} m -${fSize} 0 a ${fSize},${fSize} 0 1,0 ${fSize*2},0 a ${fSize},${fSize} 0 1,0 -${fSize*2},0" fill="${cfg.flowerColor}" opacity="0.95"/>`;
                    flowerPaths += `<circle cx="${fx}" cy="${fy}" r="${fSize*0.4}" fill="#f1c40f"/>`; 
                }
            }

            // Frutas 
            if (state === 'FRUITING' && cfg.hasFruits) {
                if (random() > 0.7) { 
                    let fx = x2 + (random() - 0.5) * length * 1.5;
                    let fy = y2 + (random() - 0.5) * length * 1.5;
                    let r = cfg.leafSizeMult * 4.0;
                    
                    fruitPaths += `<circle cx="${fx}" cy="${fy}" r="${r}" fill="${cfg.fruitColor}"/>`;
                    fruitPaths += `<circle cx="${fx-r*0.3}" cy="${fy-r*0.3}" r="${r*0.3}" fill="#ffffff" opacity="0.5"/>`;
                }
            }
        }
    }

    // NUEVO: Algoritmo botánico específico para Pino Clásico cónico de altísima complejidad.
    // Corrección de proporciones para evitar el "efecto palo" y maximizar la frondosidad.
    function drawPine(x, y) {
        // Redujimos la altura base y aumentamos el ancho base masivamente para compensar 
        // los multiplicadores del config (heightMult: 3.5, radiusMult: 0.35) y lograr el cono.
        let trunkH = 130 * (cfg.heightMult || 1.0); // Altura total dentro del canvas
        let trunkW = 60 * (cfg.radiusMult || 1.0);  // Grosor del tronco
        let topY = y - trunkH;

        // Tronco recto y cónico
        branchPaths += `<path d="M ${x - trunkW/2} ${y} L ${x + trunkW/2} ${y} L ${x + trunkW*0.15} ${topY} L ${x - trunkW*0.15} ${topY} Z" fill="url(#barkGrad_${configName})" filter="url(#barkTexture_${configName})"/>`;

        // Raíces
        for(let r=0; r<5; r++) {
            let rAngle = Math.PI/2 + (random() - 0.5) * 2.5; 
            let rLen = trunkW * (1.5 + random());
            let rx = x + Math.cos(rAngle) * rLen;
            let ry = y + Math.sin(rAngle) * rLen * 0.4; 
            branchPaths += `<path d="M ${x} ${y-10} Q ${x + (rx-x)*0.5} ${y} ${rx} ${ry}" stroke="url(#barkGrad_${configName})" stroke-width="${trunkW*0.7}" stroke-linecap="round" fill="none" filter="url(#barkTexture_${configName})"/>`;
        }

        // Capas del pino (Tiers)
        let numTiers = 25 + Math.floor(random() * 5); // Muchas capas para densidad extrema
        let startY = y - trunkH * 0.12; // Base del follaje
        let tierHeight = (trunkH * 0.88) / numTiers;

        for(let i=0; i<numTiers; i++) {
            let progress = i / numTiers; 
            let currentY = startY - (i * tierHeight);
            
            // Ancho base muy amplio que se reduce formando un cono perfecto
            let width = 500 * (cfg.radiusMult || 1.0) * (1 - Math.pow(progress, 0.85)); 
            let peakY = currentY - tierHeight * 3.5;

            // Base de sombra sólida trasera para dar cuerpo y que no se vea "hueco"
            let shadowWidth = width * 0.85;
            leafPaths += `<path d="M ${x} ${peakY + tierHeight} L ${x + shadowWidth/2} ${currentY} L ${x - shadowWidth/2} ${currentY} Z" fill="#0b1c08" opacity="0.95"/>`;

            // CIENTOS DE FINAS HOJAS (Clústeres de agujas)
            let needlesInTier = 150 + Math.floor(random() * 100) * (1 - progress); 
            
            for(let n=0; n<needlesInTier; n++) {
                let u = random();
                let v = random();
                if (u + v > 1) { u = 1 - u; v = 1 - v; }
                
                // Distribución baricéntrica perfecta dentro del triángulo de la capa
                let nx = x * (1 - u - v) + (x + width/2) * u + (x - width/2) * v;
                let ny = peakY * (1 - u - v) + currentY * u + currentY * v;

                nx += (random() - 0.5) * 12; // Ruido controlado para mantener la silueta
                ny += (random() - 0.5) * 12;

                let nLen = 10 + random() * 18; // Agujas largas cayendo hacia abajo
                let spread = 3 + random() * 7; 

                // Variedad de tonos verde pino
                let rColor = random();
                let color = cfg.leafDark;
                if (rColor > 0.8) color = cfg.leafLight;
                else if (rColor > 0.5) color = '#234d20';
                else if (rColor > 0.3) color = '#153112';
                else if (rColor > 0.1) color = '#2e6329';
                
                // Trazado unificado de 4 agujas por racimo para optimizar SVG
                let clusterPath = `M ${nx} ${ny} l ${-spread} ${nLen} M ${nx} ${ny} l ${-spread*0.3} ${nLen*1.15} M ${nx} ${ny} l ${spread*0.3} ${nLen*1.15} M ${nx} ${ny} l ${spread} ${nLen}`;
                
                leafPaths += `<path d="${clusterPath}" stroke="${color}" stroke-width="${1.0 + random() * 0.8}" stroke-linecap="round" fill="none" opacity="${0.8 + random()*0.2}"/>`;
            }

            // Ramas secas asomando ocasionalmente
            if (random() > 0.6) {
                let side = random() > 0.5 ? 1 : -1;
                let bX = x + side * (width * 0.4);
                let bY = currentY - random() * 10;
                branchPaths += `<path d="M ${x} ${currentY - tierHeight} Q ${x + side*15} ${bY-5} ${bX} ${bY}" stroke="url(#barkGrad_${configName})" stroke-width="${2 + random()*2}" stroke-linecap="round" fill="none"/>`;
            }
        }
    }

    let canvasW = 450;
    let canvasH = 550;

    if (cfg.leafShape === 'pine_needles') {
        drawPine(canvasW/2, canvasH - 40);
    } else {
        // Grosor base incrementado de 45 a 55 para mayor solidez en el resto de árboles
        drawBranch(canvasW/2, canvasH - 40, 100 * (cfg.heightMult/2.5), -Math.PI/2, 0, cfg.maxDepth, 55 * cfg.radiusMult);
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasW}" height="${canvasH}" viewBox="0 0 ${canvasW} ${canvasH}">
        <defs>
            <filter id="barkTexture_${configName}" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.02 0.3" numOctaves="4" result="noise"/>
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0" in="noise" result="coloredNoise"/>
                <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture"/>
                <feBlend mode="multiply" in="texture" in2="SourceGraphic" result="blended"/>
                
                <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" result="dispNoise"/>
                <feDisplacementMap in="blended" in2="dispNoise" scale="4" xChannelSelector="R" yChannelSelector="G"/>
            </filter>

            <filter id="leafTexture_${configName}">
                <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" result="noise"/>
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.35 0" in="noise" result="coloredNoise"/>
                <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture"/>
                <feBlend mode="multiply" in="texture" in2="SourceGraphic"/>
            </filter>

            <linearGradient id="barkGrad_${configName}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${cfg.barkDark}"/>
                <stop offset="50%" stop-color="${cfg.barkLight}"/>
                <stop offset="100%" stop-color="${cfg.barkDark}"/>
            </linearGradient>
        </defs>
        
        <ellipse cx="${canvasW/2}" cy="${canvasH - 35}" rx="50" ry="15" fill="rgba(0,0,0,0.4)"/>
        
        <g id="branches">${branchPaths}</g>
        <g id="leaves">${leafPaths}</g>
        <g id="flowers">${flowerPaths}</g>
        <g id="fruits">${fruitPaths}</g>
    </svg>`;
}