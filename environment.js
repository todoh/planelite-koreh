// PLANELITE - KOREH/environment.js

// ----- PREPARACIÓN DE HIERBA INSTANCIADA (INSTANCING) -----
const grassGeo = new THREE.PlaneGeometry(2, 15, 1, 1);
grassGeo.translate(0, 7.5, 0); 

const forestGrassMat = new THREE.MeshLambertMaterial({ color: 0x44aa44, side: THREE.DoubleSide }); 
const savannaGrassMat = new THREE.MeshLambertMaterial({ color: 0xb5a642, side: THREE.DoubleSide }); 

const maxForestGrass = 25000;
const maxSavannaGrass = 10000;

const forestGrassMesh = new THREE.InstancedMesh(grassGeo, forestGrassMat, maxForestGrass);
const savannaGrassMesh = new THREE.InstancedMesh(grassGeo, savannaGrassMat, maxSavannaGrass);

forestGrassMesh.castShadow = false; 
savannaGrassMesh.castShadow = false;

scene.add(forestGrassMesh);
scene.add(savannaGrassMesh);

let currentForestGrassCount = 0;
let currentSavannaGrassCount = 0;

const dummyGrass = new THREE.Object3D();

// ----- SISTEMA DE CLIMA DINÁMICO (NUEVO) -----
const WeatherSystem = {
    state: 'CLEAR', // CLEAR, WINDY, RAINY, STORM
    windAngle: 0,
    windForce: 0.2,
    targetWindForce: 0.2,
    rainIntensity: 0,
    changeTimer: 1000,

    update: function() {
        this.changeTimer--;
        if (this.changeTimer <= 0) {
            this.changeWeather();
        }

        // Transición suave del viento
        this.windForce += (this.targetWindForce - this.windForce) * 0.01;
        this.windAngle += 0.002; // El viento rota muy lentamente

        // Lógica de lluvia
        if (this.state === 'RAINY' || this.state === 'STORM') {
            this.rainIntensity = Math.min(1.0, this.rainIntensity + 0.01);
        } else {
            this.rainIntensity = Math.max(0, this.rainIntensity - 0.01);
        }
    },

    changeWeather: function() {
        const r = Math.random();
        if (r < 0.6) {
            this.state = 'CLEAR';
            this.targetWindForce = 0.1 + Math.random() * 0.3;
        } else if (r < 0.85) {
            this.state = 'WINDY';
            this.targetWindForce = 0.8 + Math.random() * 1.2;
        } else {
            this.state = 'RAINY';
            this.targetWindForce = 0.5 + Math.random() * 0.5;
        }
        this.changeTimer = 3000 + Math.random() * 5000;
        console.log("El clima ha cambiado a: " + this.state);
    }
};

// ----- SISTEMA DE DÍA Y NOCHE MEJORADO -----
let dayTime = 0.6; 
// 60 fps * 60 segundos * 5 minutos = 18.000 fotogramas por ciclo.
const daySpeed = 1 / 18000; 

const sunMesh = new THREE.Group();
const sunGeo = new THREE.SphereGeometry(180, 32, 32);
const sunMat = new THREE.MeshBasicMaterial({color: 0xffffff});
const sunCore = new THREE.Mesh(sunGeo, sunMat);

const sunAuraGeo = new THREE.SphereGeometry(300, 32, 32);
const sunAuraMat = new THREE.MeshBasicMaterial({
    color: 0xffaa00, 
    transparent: true, 
    opacity: 0.4, 
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
});
const sunAura = new THREE.Mesh(sunAuraGeo, sunAuraMat);

const sunAuraGeo2 = new THREE.SphereGeometry(450, 32, 32);
const sunAuraMat2 = new THREE.MeshBasicMaterial({
    color: 0xff6600, 
    transparent: true, 
    opacity: 0.15, 
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
});
const sunAura2 = new THREE.Mesh(sunAuraGeo2, sunAuraMat2);

sunMesh.add(sunCore);
sunMesh.add(sunAura);
sunMesh.add(sunAura2);
scene.add(sunMesh);

const moonMesh = new THREE.Group();
const moonGeo = new THREE.SphereGeometry(120, 32, 32);
const moonMat = new THREE.MeshLambertMaterial({color: 0xdddddd, emissive: 0x222233});
const moonCore = new THREE.Mesh(moonGeo, moonMat);

for(let i=0; i<20; i++) {
    const craterGeo = new THREE.SphereGeometry(8 + Math.random()*12, 16, 16);
    const craterMat = new THREE.MeshLambertMaterial({color: 0x999999, emissive: 0x111111});
    const crater = new THREE.Mesh(craterGeo, craterMat);
    let theta = Math.random() * Math.PI * 2;
    let phi = Math.acos((Math.random() * 2) - 1);
    let r = 116; 
    crater.position.set(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
    crater.lookAt(0,0,0);
    crater.scale.set(1, 1, 0.3);
    moonCore.add(crater);
}

const moonAuraGeo = new THREE.SphereGeometry(180, 32, 32);
const moonAuraMat = new THREE.MeshBasicMaterial({
    color: 0x66aaff, 
    transparent: true, 
    opacity: 0.15, 
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
});
const moonAura = new THREE.Mesh(moonAuraGeo, moonAuraMat);

moonMesh.add(moonCore);
moonMesh.add(moonAura);
scene.add(moonMesh);

const cloudsGroup = new THREE.Group();
const cloudGeo = new THREE.SphereGeometry(1, 8, 8);
const cloudMat = new THREE.MeshLambertMaterial({color: 0xffffff, transparent: true, opacity: 0.9});
for(let i = 0; i < 30; i++) {
    let cloud = new THREE.Group();
    for(let j = 0; j < 6; j++) {
        let puff = new THREE.Mesh(cloudGeo, cloudMat);
        let s = 30 + Math.random() * 30;
        puff.scale.set(s, s*0.5, s);
        puff.position.set((Math.random()-0.5)*60, (Math.random()-0.5)*20, (Math.random()-0.5)*60);
        cloud.add(puff);
    }
    cloud.position.set((Math.random()-0.5)*4000, 600 + Math.random()*300, (Math.random()-0.5)*4000);
    cloudsGroup.add(cloud);
}
scene.add(cloudsGroup);

function updateTime2D() {
    dayTime += daySpeed;
    if (dayTime >= 1.0) dayTime -= 1.0;
    
    if (typeof WeatherSystem !== 'undefined') WeatherSystem.update();
    
    // Convertir el ciclo de 0 a 1 en horas y minutos para la UI
    const timeEl = document.getElementById('timeDisplay');
    if (timeEl) {
        let horasDecimales = dayTime * 24;
        let horas = Math.floor(horasDecimales);
        let minutos = Math.floor((horasDecimales - horas) * 60);
        timeEl.innerText = `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;
    }
}

function getDarknessAlpha() {
    const maxDarkness = 0.65; 
    if (dayTime < 0.25) return maxDarkness; // 00:00 a 06:00
    else if (dayTime < 0.35) return maxDarkness - ((dayTime - 0.25) / 0.10) * maxDarkness; // 06:00 a 08:24
    else if (dayTime < 0.833) return 0; // 08:24 a 20:00 (Día)
    else if (dayTime < 0.875) return ((dayTime - 0.833) / 0.042) * maxDarkness; // 20:00 a 21:00 (Atardeciendo)
    else return maxDarkness; // 21:00 a 23:59 (Noche absoluta)
}

function drawLighting2D(ctx, camera2D, zoom, canvasWidth, canvasHeight, player, worldEntities) {
    let darkness = getDarknessAlpha();
    
    // Lluvia (Efecto visual emergente)
    if (typeof WeatherSystem !== 'undefined' && WeatherSystem.rainIntensity > 0) {
        ctx.strokeStyle = `rgba(150, 200, 255, ${WeatherSystem.rainIntensity * 0.4})`;
        ctx.lineWidth = 1;
        for(let i=0; i<40; i++) {
            let rx = Math.random() * canvasWidth;
            let ry = Math.random() * canvasHeight;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx + WeatherSystem.windForce * 10, ry + 20);
            ctx.stroke();
        }
        darkness = Math.min(0.75, darkness + WeatherSystem.rainIntensity * 0.3);
    }

    if (dayTime >= 0.20 && dayTime <= 0.35) {
        // Luz del amanecer intacta
        let intensity = Math.sin(((dayTime - 0.20) / 0.15) * Math.PI);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = `rgba(255, 120, 50, ${intensity * 0.15})`; 
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    } else if (dayTime >= 0.79 && dayTime <= 0.90) {
        // Luz del atardecer movida para coincidir con la caída de la noche a las 21:00
        let intensity = Math.sin(((dayTime - 0.79) / 0.11) * Math.PI);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = `rgba(255, 80, 20, ${intensity * 0.25})`; 
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    if (darkness <= 0.02) {
        ctx.globalCompositeOperation = 'source-over'; 
        return;
    }

    if (!window.lightCanvas) {
        window.lightCanvas = document.createElement('canvas');
        window.lightCtx = window.lightCanvas.getContext('2d', { alpha: true });
    }
    if (window.lightCanvas.width !== canvasWidth || window.lightCanvas.height !== canvasHeight) {
        window.lightCanvas.width = canvasWidth;
        window.lightCanvas.height = canvasHeight;
    }

    // Abriendo la función del canvas auxiliar para las luces
    const lCtx = window.lightCtx;
    
    lCtx.clearRect(0, 0, canvasWidth, canvasHeight);
    
    lCtx.globalCompositeOperation = 'source-over';
    lCtx.fillStyle = `rgba(10, 15, 30, ${darkness})`;
    lCtx.fillRect(0, 0, canvasWidth, canvasHeight);
    
    lCtx.globalCompositeOperation = 'destination-out';

    function drawLight(worldX, worldY, radius, intensity) {
        const screenX = (worldX - camera2D.x) * zoom + canvasWidth / 2;
        const screenY = (worldY - camera2D.y) * zoom * 0.75 + canvasHeight / 2;
        const scaledRadius = radius * zoom;
        
        if (screenX + scaledRadius < 0 || screenX - scaledRadius > canvasWidth || screenY + scaledRadius < 0 || screenY - scaledRadius > canvasHeight) return; 
        
        const grad = lCtx.createRadialGradient(screenX, screenY, 0, screenX, screenY, scaledRadius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${intensity})`);
        grad.addColorStop(0.3, `rgba(255, 255, 255, ${intensity * 0.7})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        lCtx.fillStyle = grad;
        lCtx.beginPath();
        lCtx.arc(screenX, screenY, scaledRadius, 0, Math.PI * 2);
        lCtx.fill();
    }

    drawLight(player.x, player.y - 10, 180, 0.4); 
    
    if (player.equipment && player.equipment.weapon === 'torch') {
        let flicker = Math.random() * 20 - 10;
        drawLight(player.x, player.y - 25, 400 + flicker, 0.95);
    }

    for (let i = 0; i < worldEntities.length; i++) {
        let ent = worldEntities[i];
        if (!ent.active) continue;
        if (ent.type === 'hut') {
            let flicker = Math.random() * 25 - 12.5;
            drawLight(ent.x, ent.y, 450 + flicker, 0.9);
        } else if (ent.constructor && ent.constructor.name === 'CaveExit') {
            drawLight(ent.x, ent.y, 250, 0.7);
        } else if (ent.constructor && ent.constructor.name === 'CrystalCluster') {
            drawLight(ent.x, ent.y, 350, 0.85);
        }
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(window.lightCanvas, 0, 0);
}