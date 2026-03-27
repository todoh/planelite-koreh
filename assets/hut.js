// PLANELITE - KOREH/assets/hut.js

// --- REGISTRO DEL SVG HIPERREALISTA DE LA CABAÑA ---
if (!Assets.hut) {
    Assets.hut = new Image();
    const hutSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
            <linearGradient id="thatchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#d4bb8a" />
                <stop offset="50%" stop-color="#c2a878" />
                <stop offset="100%" stop-color="#a08a5b" />
            </linearGradient>
            <linearGradient id="woodWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#5d4037" />
                <stop offset="100%" stop-color="#3e2723" />
            </linearGradient>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" flood-opacity="0.4"/>
            </filter>
        </defs>
        <ellipse cx="80" cy="145" rx="65" ry="12" fill="rgba(0,0,0,0.25)"/>
        <path d="M 25 140 L 135 140 L 135 90 L 25 90 Z" fill="url(#woodWallGrad)"/>
        <line x1="45" y1="90" x2="45" y2="140" stroke="#2d1b16" stroke-width="1.5" opacity="0.6"/>
        <line x1="115" y1="90" x2="115" y2="140" stroke="#2d1b16" stroke-width="1.5" opacity="0.6"/>
        <rect x="25" y="90" width="8" height="50" fill="#2d1b16"/>
        <rect x="127" y="90" width="8" height="50" fill="#2d1b16"/>
        <path d="M 65 140 L 95 140 L 95 105 Q 80 100 65 105 Z" fill="#1a0f0a" filter="url(#softShadow)"/>
        <path d="M 10 95 L 150 95 L 80 10 Z" fill="url(#thatchGrad)" filter="url(#softShadow)"/>
        <g stroke="#8a734a" stroke-width="0.8" opacity="0.4">
            <line x1="80" y1="10" x2="20" y2="95" /><line x1="80" y1="10" x2="40" y2="95" />
            <line x1="80" y1="10" x2="60" y2="95" /><line x1="80" y1="10" x2="100" y2="95" />
            <line x1="80" y1="10" x2="120" y2="95" /><line x1="80" y1="10" x2="140" y2="95" />
        </g>
        <path d="M 10 95 L 150 95 L 135 102 L 25 102 Z" fill="rgba(0,0,0,0.2)"/>
        <g stroke="#5d4037" stroke-width="5" stroke-linecap="round">
            <line x1="70" y1="25" x2="90" y2="2" /><line x1="90" y1="25" x2="70" y2="2" />
        </g>
    </svg>`;
    Assets.hut.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(hutSvg);
}

// --- TEXTURAS PROCEDURALES PARA EL MODELO 3D ---
const thatchCanvas = document.createElement('canvas');
thatchCanvas.width = 256; thatchCanvas.height = 256;
const thatchCtx = thatchCanvas.getContext('2d');
thatchCtx.fillStyle = '#c2a878';
thatchCtx.fillRect(0, 0, 256, 256);
for (let i = 0; i < 3000; i++) {
    const isDark = Math.random() > 0.5;
    thatchCtx.fillStyle = isDark ? '#b09664' : '#d4bb8a';
    thatchCtx.globalAlpha = Math.random() * 0.6 + 0.2;
    thatchCtx.fillRect(Math.random() * 256, Math.random() * 256, 1.5, Math.random() * 25 + 5);
}
const thatchTex = new THREE.CanvasTexture(thatchCanvas);
thatchTex.wrapS = THREE.RepeatWrapping; thatchTex.wrapT = THREE.RepeatWrapping;
thatchTex.repeat.set(4, 2);

const hutWoodCanvas = document.createElement('canvas');
hutWoodCanvas.width = 256; hutWoodCanvas.height = 256;
const hutWoodCtx = hutWoodCanvas.getContext('2d');
hutWoodCtx.fillStyle = '#4e342e';
hutWoodCtx.fillRect(0, 0, 256, 256);
for (let i = 0; i < 800; i++) {
    hutWoodCtx.fillStyle = Math.random() > 0.5 ? '#3e2723' : '#5d4037';
    hutWoodCtx.globalAlpha = 0.7;
    hutWoodCtx.fillRect(Math.random() * 256, Math.random() * 256, Math.random() * 3 + 1, Math.random() * 40 + 10);
}
const hutWoodTex = new THREE.CanvasTexture(hutWoodCanvas);
hutWoodTex.wrapS = THREE.RepeatWrapping; hutWoodTex.wrapT = THREE.RepeatWrapping;

const hutRoofMat = new THREE.MeshLambertMaterial({ map: thatchTex, color: 0xf5f5f5 }); 
const hutPillarMat = new THREE.MeshLambertMaterial({ map: hutWoodTex, color: 0xdddddd });

// --- ENTIDADES DE INTERIOR (MAPAS PEQUEÑOS EN MEMORIA) ---
class InteriorFloor {
    constructor(x, y, w, h, plane) {
        this.x = x; this.y = y; this.w = w; this.h = h;
        this.plane = plane; this.type = 'interior_floor';
        this.solid = false; this.active = true;
        this.zIndex = -1; 
    }
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = '#3e2723';
        ctx.fillRect(-this.w/2, -this.h/2, this.w, this.h);
        
        ctx.strokeStyle = '#2d1a11';
        ctx.lineWidth = 2;
        for(let i = -this.w/2 + 20; i < this.w/2; i+= 40) {
            ctx.beginPath(); ctx.moveTo(i, -this.h/2); ctx.lineTo(i, this.h/2); ctx.stroke();
        }
        
        ctx.fillStyle = '#5D4037';
        ctx.fillRect(-this.w/4, -this.h/4, this.w/2, this.h/2);
        ctx.restore();
    }
    update() {}
}

class InteriorWall {
    constructor(x, y, w, h, plane) {
        this.x = x; this.y = y;
        this.colWidth = w; this.colHeight = h;
        this.plane = plane; this.type = 'interior_wall';
        this.solid = true; this.active = true;
    }
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = '#1a0f0a';
        ctx.fillRect(-this.colWidth/2, -this.colHeight/2, this.colWidth, this.colHeight);
        ctx.restore();
    }
    update() {}
}

class InteriorExit {
    constructor(x, y, returnX, returnY, plane) {
        this.x = x; this.y = y;
        this.returnX = returnX; this.returnY = returnY;
        this.plane = plane; this.type = 'interior_exit';
        this.solid = false; this.active = true;
        this.size = 60;
        this.zIndex = -1; 
    }
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(-30, -10, 60, 20);
        ctx.fillStyle = '#fff';
        ctx.font = "bold 12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("", 0, -15);
        ctx.restore();
    }
    update() {
        if (currentPlane === this.plane && typeof planeCooldown !== 'undefined' && planeCooldown <= 0) {
            // Rectángulo exacto para la alfombra de salida
            let isAtExitX = Math.abs(player.x - this.x) < 30;
            let isAtExitY = Math.abs(player.y - this.y) < 15;
            
            if (isAtExitX && isAtExitY) {
                switchPlane('surface', this.returnX, this.returnY);
            }
        }
    }
}

// --- CABAÑA PRINCIPAL ---
class Hut {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.plane = 'surface'; 
        
        this.size = (size && size > 100) ? size : (size || 140) * 4.2; 
        
        this.type = 'hut';
        this.solid = true; 
        this.collectable = false;
        this.active = true;

        this.colWidth = this.size * 0.8;
        this.colHeight = this.size * 0.2; 
        this.colOffsetX = 0;
        this.colOffsetY = 0; 

        this.interiorId = 'interior_hut_' + Math.floor(Math.random() * 1000000);

        this.mesh = new THREE.Group();
        const baseSize = 120;
        const radius = baseSize * 0.4;
        const pillarHeight = baseSize * 0.35;

        const roofGroup = new THREE.Group();
        const roofGeoBase = new THREE.ConeGeometry(radius * 1.3, pillarHeight * 1.1, 16);
        const roof1 = new THREE.Mesh(roofGeoBase, hutRoofMat.clone());
        roof1.position.y = pillarHeight + (pillarHeight * 0.55);
        roof1.castShadow = true; roof1.receiveShadow = true;
        roofGroup.add(roof1);
        this.mesh.add(roofGroup);

        const numPillars = 8;
        for (let i = 1; i < numPillars; i++) {
            const angle = (Math.PI * 2 / numPillars) * i;
            const pillarGeo = new THREE.CylinderGeometry(2.5, 3, pillarHeight, 7);
            const pillar = new THREE.Mesh(pillarGeo, hutPillarMat); 
            pillar.position.set(Math.cos(angle) * (radius * 0.95), pillarHeight / 2, Math.sin(angle) * (radius * 0.95));
            this.mesh.add(pillar);
        }

        const finalScale = 14.7; 
        this.mesh.scale.set(finalScale, finalScale, finalScale);
        
        this.mesh.position.set(x, 0, y);
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;

        if (typeof scene !== 'undefined') scene.add(this.mesh);

        this.generateInterior();
    }

    generateInterior() {
        if (typeof worldEntities === 'undefined') return;

        const w = 400;
        const h = 400;
        const wallThickness = 40;

        worldEntities.push(new InteriorFloor(0, 0, w, h, this.interiorId));

        worldEntities.push(new InteriorWall(0, -h/2 - wallThickness/2, w + wallThickness*2, wallThickness, this.interiorId));
        worldEntities.push(new InteriorWall(0, h/2 + wallThickness/2, w + wallThickness*2, wallThickness, this.interiorId));
        worldEntities.push(new InteriorWall(-w/2 - wallThickness/2, 0, wallThickness, h + wallThickness*2, this.interiorId));
        worldEntities.push(new InteriorWall(w/2 + wallThickness/2, 0, wallThickness, h + wallThickness*2, this.interiorId));

        // Cuando el jugador sale, lo teletransportamos justo dando un paso afuera de la puerta
        let spawnOutY = this.y + (this.colHeight / 2) + 40;
        worldEntities.push(new InteriorExit(0, h/2 - 20, this.x, spawnOutY, this.interiorId));
    }

    update() {
        if (this.plane && this.plane !== currentPlane) return;
        
        if (typeof planeCooldown !== 'undefined' && planeCooldown <= 0) {
            // === ZONA EXACTA DE LA PUERTA ===
            // Calculamos la posición del borde inferior de la colisión sólida (Y)
            let doorY = this.y + (this.colHeight / 2) + 15; 
            
            // Verificamos si el jugador está en un rectángulo estrecho exacto
            let isAtDoorX = Math.abs(player.x - this.x) < 25; // 50px de ancho (Alineado con el centro de la cabaña)
            let isAtDoorY = Math.abs(player.y - doorY) < 15;  // 30px de margen de profundidad
            
            if (isAtDoorX && isAtDoorY) {
                switchPlane(this.interiorId, 0, 140);
            }
        }
    }

    draw(ctx) {
        if (!this.active || (this.plane && this.plane !== currentPlane)) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);

        if (Assets.hut && Assets.hut.complete) {
            ctx.drawImage(Assets.hut, -this.size / 2, -this.size * 0.9, this.size, this.size);
        } else {
            ctx.fillStyle = '#c2a878';
            ctx.beginPath();
            ctx.moveTo(-this.size/2, 0);
            ctx.lineTo(this.size/2, 0);
            ctx.lineTo(0, -this.size);
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }
}