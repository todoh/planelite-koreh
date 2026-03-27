// planelite lite/player.js

const player = {
    x: 0,
    y: 0,
    size: 40,
    speed: 5,
    facing: 'down', // Direcciones: 'up', 'down', 'left', 'right'
    facingRight: true, 
    inventory: {
        berry: 0, stick: 0, stoneItem: 0, mushroom: 0, wood: 0, axe: 0, pickaxe: 0, 
        hutItem: 0, bicycle: 0, torch: 0, meat: 0, apple: 0
    },
    equipment: { weapon: null },
    health: 100, maxHealth: 100,
    isMoving: false,
    isMounted: false,
    
    // Controladores de animación y VFX
    attackTimer: 0,
    attackAnim: 0, 
    moveTimer: 0,
    blinkTimer: 100,
    leanAngle: 0,
    particles: [],

    update: function() {
        let dx = 0;
        let dy = 0;

        // --- LÓGICA DE MOVIMIENTO ---
        if (keys.w) dy -= this.speed;
        if (keys.s) dy += this.speed;
        if (keys.a) dx -= this.speed;
        if (keys.d) dx += this.speed;

        if (typeof targetPos !== 'undefined' && targetPos) {
            const diffX = targetPos.x - this.x;
            const diffY = targetPos.y - this.y;
            const distance = Math.sqrt(diffX * diffX + diffY * diffY);
            
            if (distance > this.speed) {
                dx = (diffX / distance) * this.speed;
                dy = (diffY / distance) * this.speed;
            } else {
                targetPos = null;
            }
        }

        // --- COLISIONES ---
        let hitboxSize = this.size * 0.5; 
        
        if (dx !== 0 && typeof checkCollision === 'function' && !checkCollision(this.x + dx - hitboxSize/2, this.y - hitboxSize/2, hitboxSize)) {
            this.x += dx;
        }
        if (dy !== 0 && typeof checkCollision === 'function' && !checkCollision(this.x - hitboxSize/2, this.y + dy - hitboxSize/2, hitboxSize)) {
            this.y += dy;
        }

        this.isMoving = (dx !== 0 || dy !== 0);

        // --- DETERMINAR DIRECCIÓN Y FÍSICAS SECUNDARIAS ---
        let targetLean = 0;
        if (this.isMoving) {
            if (Math.abs(dx) > Math.abs(dy)) {
                this.facing = dx > 0 ? 'right' : 'left';
                this.facingRight = dx > 0;
                targetLean = dx > 0 ? 0.15 : -0.15; // Inclinación lateral
            } else {
                this.facing = dy > 0 ? 'down' : 'up';
                targetLean = dy > 0 ? -0.1 : 0.15; // Inclinación frontal/trasera
            }
            this.moveTimer += 0.22; 
            
            // Generar partículas de polvo (VFX)
            if (Math.random() < 0.3) {
                this.particles.push({
                    ox: (Math.random() - 0.5) * 16,
                    oy: 8 + (Math.random() - 0.5) * 4,
                    vx: -dx * 0.05,
                    vy: -dy * 0.05,
                    life: 1,
                    maxLife: 1,
                    size: Math.random() * 3 + 2
                });
            }
        } else {
            this.moveTimer += (0 - this.moveTimer) * 0.15; 
        }

        // Suavizado de la inclinación del cuerpo (Inercia)
        this.leanAngle += (targetLean - this.leanAngle) * 0.2;

        // Actualizar partículas de polvo
        for (let i = this.particles.length - 1; i >= 0; i--) {
            let p = this.particles[i];
            p.ox += p.vx;
            p.oy += p.vy;
            p.life -= 0.05;
            if (p.life <= 0) this.particles.splice(i, 1);
        }

        // Temporizador de parpadeo (Vida y expresividad)
        this.blinkTimer--;
        if (this.blinkTimer <= 0) {
            this.blinkTimer = Math.random() * 150 + 50; 
        }

        // --- ATAQUE CONTINUO ---
        if (this.attackTimer > 0) {
            this.attackTimer--;
            let progress = 1 - (this.attackTimer / 20); 
            this.attackAnim = Math.sin(progress * Math.PI);
        } else {
            this.attackAnim = 0;
            if (typeof window !== 'undefined' && window.isRightMouseDown && typeof triggerAttack === 'function') {
                triggerAttack();
            }
        }

        // --- SONIDO DE PASOS (AUDIO PROCEDURAL) ---
        if (typeof FootstepController !== 'undefined') {
            FootstepController.update(this);
        }
    },

    draw: function(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        // --- PALETA DE COLORES ---
        const cSkin = '#f0c7a5';       
        const cSkinDark = '#d9aa82';   
        const cShirt = '#2b3a4a';      
        const cShirtDark = '#1d2733';  
        const cArmor = '#636e72';      
        const cPants = '#4e342e';      
        const cPantsDark = '#3e2723';  
        const cHair = '#a04000';       
        const cHairDark = '#7e3300';   
        const cCape = '#1e8449';       
        const cBoots = '#151515';      
        const cBootsLight = '#2a2a2a'; 
        const cBelt = '#1a1a1a';
        const cBuckle = '#d4ac0d';

        // --- VARIABLES DE ANIMACIÓN ---
        let bounce = this.isMoving ? Math.abs(Math.sin(this.moveTimer)) * 3 : 0;
        let swing = this.isMoving ? Math.sin(this.moveTimer) * 25 : 0; 
        let breath = this.isMoving ? 0 : Math.sin(Date.now() * 0.002) * 1; 
        let isBlinking = this.blinkTimer < 8;
        
        // Pelo y tela independientes del ciclo de caminar (Onda senoidal desfasada)
        let windEffect = Math.sin(Date.now() * 0.003 + (this.x * 0.01)) * 5; 

        // --- RENDERIZADO DE PARTÍCULAS (Polvo) ---
        ctx.fillStyle = 'rgba(150, 140, 120, 0.4)';
        for (let p of this.particles) {
            ctx.globalAlpha = p.life / p.maxLife;
            ctx.beginPath();
            ctx.arc(p.ox, p.oy, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1.0;

        // Sombra dinámica (Escala con el rebote del paso)
        ctx.fillStyle = `rgba(0,0,0,${0.35 - bounce * 0.02})`;
        ctx.beginPath();
        ctx.ellipse(0, 6 + bounce * 0.3, 18 - bounce * 0.5, 8 - bounce * 0.2, 0, 0, Math.PI*2);
        ctx.fill();

        const hipY = -22 - bounce; 
        ctx.translate(0, hipY);

        // --- FUNCIÓN DE DIBUJO DE EXTREMIDADES (Articulaciones y Capas) ---
        const drawOrganicLimb = (x, y, wTop, wBottom, len1, len2, col1, col2, ang1, ang2, isLeg, dirFace, hasSleeve = false) => {
            ctx.save();
            ctx.translate(x, y);
            
            // Falso 3D
            ctx.shadowColor = 'rgba(0,0,0,0.25)';
            ctx.shadowBlur = 3;
            ctx.shadowOffsetY = 2;

            // --- PARTE SUPERIOR (Muslo / Bíceps) ---
            ctx.rotate(ang1 * Math.PI / 180);
            ctx.fillStyle = col1;
            let currentTopW = hasSleeve ? wTop * 1.2 : wTop; // Volumen extra para mangas
            
            ctx.beginPath();
            ctx.moveTo(-currentTopW/2, 0);
            ctx.lineTo(currentTopW/2, 0);
            ctx.quadraticCurveTo(currentTopW/2.2, len1/2, wBottom/2, len1);
            ctx.lineTo(-wBottom/2, len1);
            ctx.quadraticCurveTo(-currentTopW/2.2, len1/2, -currentTopW/2, 0);
            ctx.fill();

            // Puño/Bajo de la ropa (Volumen extra)
            if (hasSleeve) {
                ctx.fillStyle = col2; // Color de sombra del puño
                ctx.fillRect(-wBottom/2 - 1, len1 - 3, wBottom + 2, 4);
            }

            // Trasladar a la articulación
            ctx.translate(0, len1);
            ctx.shadowColor = 'transparent'; 
            
            // --- ARTICULACIÓN EXPLÍCITA (Rodilla/Codo) ---
            ctx.fillStyle = isLeg ? col1 : (hasSleeve ? cSkinDark : col1);
            ctx.beginPath();
            ctx.arc(0, 0, wBottom/1.8, 0, Math.PI*2);
            ctx.fill();

            // --- PARTE INFERIOR (Pantorrilla / Antebrazo) ---
            ctx.rotate(ang2 * Math.PI / 180);
            ctx.fillStyle = isLeg ? col2 : cSkin; 
            let wWrist = isLeg ? wBottom * 0.8 : wBottom * 0.6; 
            
            ctx.beginPath();
            ctx.moveTo(-wBottom/2, 0);
            ctx.lineTo(wBottom/2, 0);
            ctx.quadraticCurveTo(wBottom/2, len2*0.6, wWrist/2, len2);
            ctx.lineTo(-wWrist/2, len2);
            ctx.quadraticCurveTo(-wBottom/2, len2*0.6, -wBottom/2, 0);
            ctx.fill();

            // --- EXTREMO (Mano / Zapato anatómicos) ---
            ctx.translate(0, len2);

            if (isLeg) {
                // Zapato con flexión de talón/punta
                ctx.fillStyle = cBoots;
                ctx.beginPath();
                if (dirFace === 'left') {
                    ctx.moveTo(-wWrist/2 + 2, 0);
                    ctx.lineTo(-wWrist/2 - 6, 6); // Punta
                    ctx.lineTo(wWrist/2 + 2, 6);  // Talón
                    ctx.lineTo(wWrist/2, 0);
                } else if (dirFace === 'right') {
                    ctx.moveTo(-wWrist/2, 0);
                    ctx.lineTo(-wWrist/2 - 2, 6); // Talón
                    ctx.lineTo(wWrist/2 + 6, 6);  // Punta
                    ctx.lineTo(wWrist/2 - 2, 0);
                } else {
                    ctx.ellipse(0, 3, wWrist*1.2, 5, 0, 0, Math.PI*2);
                }
                ctx.fill();
                
                // Brillo especular en la bota
                ctx.fillStyle = 'rgba(255,255,255,0.1)';
                ctx.beginPath(); ctx.ellipse(dirFace === 'left' ? -2 : 2, 2, 2, 1, 0, 0, Math.PI*2); ctx.fill();
            } else {
                // Mano (dorso plano, nudillos curvos)
                ctx.fillStyle = cSkin;
                ctx.beginPath();
                if (dirFace === 'left' || (dirFace === 'down' && x > 0)) {
                    ctx.moveTo(-wWrist*0.8, -1); ctx.quadraticCurveTo(-wWrist*1.2, 4, -wWrist*0.2, 5);
                    ctx.lineTo(wWrist*0.8, 4); ctx.lineTo(wWrist*0.8, -1);
                } else {
                    ctx.moveTo(wWrist*0.8, -1); ctx.quadraticCurveTo(wWrist*1.2, 4, wWrist*0.2, 5);
                    ctx.lineTo(-wWrist*0.8, 4); ctx.lineTo(-wWrist*0.8, -1);
                }
                ctx.fill();
                // Línea de separación de dedos
                ctx.strokeStyle = cSkinDark; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(0, 1); ctx.lineTo(0, 4); ctx.stroke();
            }
            ctx.restore();
        };

        // Proporciones anatómicas
        const limbL1 = 12; 
        const limbL2 = 12; 
        const armW = 7;    
        const legW = 8;    
        const pelvisH = 6;
        const chestH = 16;
        const shoulderW = 18; 
        const waistW = 13;    

        let torsoTwist = this.isMoving ? Math.sin(this.moveTimer) * 0.15 : 0;

        // FUNCIÓN AUXILIAR: Dibujar inventario en la espalda (Mochila)
        const drawBackpack = (dirX, isProfile) => {
            let hasItems = this.inventory.wood > 0 || this.inventory.stoneItem > 0 || this.inventory.berry > 0;
            if (hasItems) {
                ctx.fillStyle = '#6e2c00'; // Cuero oscuro
                ctx.beginPath();
                if (isProfile) {
                    ctx.roundRect(-8 * dirX, -chestH - pelvisH + 2, 6, 12, 2);
                } else {
                    ctx.roundRect(-6, -chestH - pelvisH + 2, 12, 14, 3);
                }
                ctx.fill();
                // Solapa mochila
                ctx.fillStyle = '#873600';
                ctx.fillRect(isProfile ? -8*dirX : -6, -chestH - pelvisH + 2, isProfile ? 6 : 12, 4);
            }
        };

        // --- RENDERIZADO POR DIRECCIÓN ---
        if (this.facing === 'up') {
            // --- ESPALDAS ---
            let elbowL = Math.max(0, -swing * 0.6); 
            let elbowR = Math.max(0, swing * 0.6);
            
            // Brazos traseros
            drawOrganicLimb(-10, -chestH - pelvisH + 2 + breath, armW, armW*0.8, limbL1, limbL2, cShirtDark, cShirtDark, swing, elbowL, false, 'up', true); 
            if (!this.equipment.weapon && this.attackAnim === 0) {
                drawOrganicLimb(10, -chestH - pelvisH + 2 + breath, armW, armW*0.8, limbL1, limbL2, cShirtDark, cShirtDark, -swing, elbowR, false, 'up', true); 
            }

            // Piernas
            let kneeL = swing > 0 ? swing * 0.9 : 0; 
            let kneeR = -swing > 0 ? -swing * 0.9 : 0;
            drawOrganicLimb(-4.5, 0, legW, legW*0.8, limbL1, limbL2, cPantsDark, cPants, -swing, kneeL, true, 'up');
            drawOrganicLimb(4.5, 0, legW, legW*0.8, limbL1, limbL2, cPantsDark, cPants, swing, kneeR, true, 'up');

            // Capa con inercia de viento
            ctx.fillStyle = cCape;
            ctx.beginPath();
            ctx.moveTo(-shoulderW/2 + 2, -chestH - pelvisH + 2 + breath);
            ctx.quadraticCurveTo(-shoulderW - (swing*0.4), 8 + windEffect, -shoulderW/2 + (swing*0.2) + windEffect, 16);
            ctx.lineTo(shoulderW/2 + (swing*0.2) + windEffect, 16);
            ctx.quadraticCurveTo(shoulderW - (swing*0.4), 8 + windEffect, shoulderW/2 - 2, -chestH - pelvisH + 2 + breath);
            ctx.fill();

            // PELVIS
            ctx.fillStyle = cPantsDark;
            ctx.beginPath(); ctx.ellipse(0, -pelvisH/2, waistW/2, pelvisH/2, 0, 0, Math.PI*2); ctx.fill();

            // TÓRAX (Gira independientemente)
            ctx.save();
            ctx.translate(0, -pelvisH);
            ctx.rotate(-torsoTwist + this.leanAngle);
            ctx.fillStyle = cShirtDark;
            ctx.beginPath();
            ctx.moveTo(-shoulderW/2, -chestH + breath);
            ctx.lineTo(shoulderW/2, -chestH + breath);
            ctx.lineTo(waistW/2, 0);
            ctx.lineTo(-waistW/2, 0);
            ctx.fill();
            
            ctx.fillStyle = cBelt;
            ctx.fillRect(-waistW/2 - 0.5, -2, waistW + 1, 4);

            drawBackpack(0, false); // Mochila en la espalda

            // Arma en reposo en la espalda
            if (this.equipment.weapon && this.attackAnim === 0 && window.WeaponAssets && window.WeaponAssets[this.equipment.weapon]) {
                ctx.save();
                ctx.rotate(Math.PI / 4);
                ctx.drawImage(window.WeaponAssets[this.equipment.weapon], -10, -15, 20, 20);
                ctx.restore();
            }

            // Cabeza posterior
            ctx.fillStyle = cSkinDark; 
            ctx.fillRect(-3, -chestH - 4 + breath, 6, 6);
            
            ctx.fillStyle = cHairDark;
            ctx.beginPath(); ctx.ellipse(0, -chestH - 7 + breath, 10, 11, 0, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = cHair;
            ctx.beginPath(); ctx.ellipse(0, -chestH - 9 + breath, 10, 11, 0, 0, Math.PI*2); ctx.fill();
            ctx.restore();

        } else if (this.facing === 'down') {
            // --- FRENTE ---
            
            // Capa asomando
            ctx.fillStyle = cCape;
            ctx.beginPath();
            ctx.roundRect(-shoulderW/2 - 2, -chestH - pelvisH, shoulderW + 4, chestH + pelvisH + 16, 6);
            ctx.fill();

            // Piernas
            let kneeL = -swing > 0 ? -swing * 0.9 : 0; 
            let kneeR = swing > 0 ? swing * 0.9 : 0;
            drawOrganicLimb(-4.5, 0, legW, legW*0.8, limbL1, limbL2, cPantsDark, cPants, swing, kneeL, true, 'down');
            drawOrganicLimb(4.5, 0, legW, legW*0.8, limbL1, limbL2, cPantsDark, cPants, -swing, kneeR, true, 'down');

            // PELVIS
            ctx.fillStyle = cPantsDark;
            ctx.beginPath(); ctx.ellipse(0, -pelvisH/2, waistW/2 + 0.5, pelvisH/2, 0, 0, Math.PI*2); ctx.fill();

            // TÓRAX
            ctx.save();
            ctx.translate(0, -pelvisH);
            ctx.rotate(torsoTwist + this.leanAngle);
            
            let tGrad = ctx.createLinearGradient(0, -chestH, 0, 0);
            tGrad.addColorStop(0, cShirt);
            tGrad.addColorStop(1, cShirtDark);
            ctx.fillStyle = tGrad;
            
            ctx.beginPath();
            ctx.moveTo(-shoulderW/2, -chestH + breath);
            ctx.quadraticCurveTo(0, -chestH - 2 + breath, shoulderW/2, -chestH + breath); 
            ctx.lineTo(waistW/2, 2); 
            ctx.lineTo(-waistW/2, 2); 
            ctx.fill();

            // Detalles del torso y Cinturón
            ctx.fillStyle = cArmor;
            ctx.beginPath(); ctx.ellipse(0, -chestH + 2 + breath, 8, 4, 0, 0, Math.PI); ctx.fill();
            // Highlight armadura
            ctx.fillStyle = 'rgba(255,255,255,0.2)';
            ctx.beginPath(); ctx.ellipse(0, -chestH + 1 + breath, 4, 1.5, 0, 0, Math.PI); ctx.fill();
            
            ctx.fillStyle = cBelt;
            ctx.beginPath(); ctx.moveTo(-waistW/2 - 0.5, -2); ctx.lineTo(waistW/2 + 0.5, -2); ctx.lineTo(waistW/2, 2); ctx.lineTo(-waistW/2, 2); ctx.fill();
            ctx.fillStyle = cBuckle;
            ctx.fillRect(-2.5, -3, 5, 6);  

            // Cuello (Volumen 3D extra)
            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.ellipse(0, -chestH - 2 + breath, 4, 3, 0, 0, Math.PI*2); ctx.fill();
            ctx.fillRect(-3, -chestH - 6 + breath, 6, 6);

            // CABEZA
            const headY = -chestH - 10 + breath;
            
            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.ellipse(-9, headY + 2, 2.5, 4, -Math.PI/8, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(9, headY + 2, 2.5, 4, Math.PI/8, 0, Math.PI*2); ctx.fill();

            ctx.fillStyle = cSkin;
            ctx.beginPath(); 
            ctx.moveTo(-8, headY - 4);
            ctx.bezierCurveTo(-9, headY - 12, 9, headY - 12, 8, headY - 4); 
            ctx.bezierCurveTo(9, headY + 6, 5, headY + 10, 0, headY + 10);  
            ctx.bezierCurveTo(-5, headY + 10, -9, headY + 6, -8, headY - 4); 
            ctx.fill();

            // Ojos con pupila y parpadeo
            if (isBlinking) {
                ctx.strokeStyle = '#2c3e50'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(-5, headY - 1); ctx.lineTo(-2, headY - 1); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(5, headY - 1); ctx.lineTo(2, headY - 1); ctx.stroke();
            } else {
                // Esclerótica (blanco del ojo)
                ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.ellipse(-3.5, headY - 1, 2.2, 3, 0, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.ellipse(3.5, headY - 1, 2.2, 3, 0, 0, Math.PI*2); ctx.fill();
                // Pupila
                let pupilOffset = (this.facing === 'left') ? -1 : (this.facing === 'right') ? 1 : 0;
                ctx.fillStyle = '#2c3e50';
                ctx.beginPath(); ctx.ellipse(-3.5 + pupilOffset, headY - 1, 1.2, 2, 0, 0, Math.PI*2); ctx.fill();
                ctx.beginPath(); ctx.ellipse(3.5 + pupilOffset, headY - 1, 1.2, 2, 0, 0, Math.PI*2); ctx.fill();
            }

            // Cejas
            ctx.lineWidth = 1.5; ctx.strokeStyle = cHairDark;
            ctx.beginPath();
            if (this.attackAnim > 0) {
                ctx.moveTo(-6, headY - 5); ctx.lineTo(-2, headY - 3); 
                ctx.moveTo(6, headY - 5); ctx.lineTo(2, headY - 3);  
            } else {
                ctx.moveTo(-6, headY - 4); ctx.quadraticCurveTo(-4, headY - 5, -2, headY - 4); 
                ctx.moveTo(6, headY - 4); ctx.quadraticCurveTo(4, headY - 5, 2, headY - 4); 
            }
            ctx.stroke();

            // Nariz (con highlight) y Boca dinámica
            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.arc(0, headY + 3, 1.5, 0, Math.PI*2); ctx.fill(); 
            ctx.fillStyle = 'rgba(255,255,255,0.3)';
            ctx.beginPath(); ctx.arc(-0.5, headY + 2.5, 0.5, 0, Math.PI*2); ctx.fill(); 

            if (this.attackAnim > 0) {
                ctx.fillStyle = '#4a0000'; // Boca abierta gritando
                ctx.beginPath(); ctx.ellipse(0, headY + 7, 2, 3, 0, 0, Math.PI*2); ctx.fill();
            } else {
                ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(-2.5, headY + 6); ctx.quadraticCurveTo(0, headY + 8, 2.5, headY + 6); ctx.stroke(); 
            }

            // Pelo
            ctx.fillStyle = cHair;
            ctx.beginPath(); ctx.arc(0, headY - 4, 9.5, Math.PI, 0); ctx.fill(); 
            ctx.beginPath();
            ctx.moveTo(-9.5, headY - 4); 
            ctx.quadraticCurveTo(-6, headY + 2, -3, headY - 2); 
            ctx.quadraticCurveTo(0, headY + 4, 3, headY - 2); 
            ctx.quadraticCurveTo(7, headY + 2, 9.5, headY - 4); 
            ctx.fill();
            // Brillo en el pelo
            ctx.fillStyle = 'rgba(255,255,255,0.15)';
            ctx.beginPath(); ctx.arc(0, headY - 4, 8, Math.PI*1.25, Math.PI*1.75); ctx.lineTo(0, headY - 8); ctx.fill();

            // Brazos frontales (Con mangas)
            ctx.fillStyle = cArmor;
            ctx.beginPath(); ctx.ellipse(-shoulderW/2 + 1, -chestH + 2 + breath, 5, 3, Math.PI/8, 0, Math.PI*2); ctx.fill();
            if (!this.equipment.weapon && this.attackAnim === 0) {
                ctx.beginPath(); ctx.ellipse(shoulderW/2 - 1, -chestH + 2 + breath, 5, 3, -Math.PI/8, 0, Math.PI*2); ctx.fill();
            }

            let elbowL = Math.abs(swing) * 0.5; 
            let elbowR = Math.abs(swing) * 0.5;
            drawOrganicLimb(-shoulderW/2 + 1, -chestH + 4 + breath, armW, armW*0.8, limbL1, limbL2, cShirt, cShirtDark, -swing, elbowL, false, 'down', true); 

            if (!this.equipment.weapon && this.attackAnim === 0) {
                drawOrganicLimb(shoulderW/2 - 1, -chestH + 4 + breath, armW, armW*0.8, limbL1, limbL2, cShirt, cShirtDark, swing, elbowR, false, 'down', true); 
            }
            
            ctx.restore();

        } else {
            // --- PERFIL (Izquierda / Derecha) ---
            let dir = this.facing === 'right' ? 1 : -1;
            
            // Brazo trasero
            let elbowB = Math.abs(swing) * 0.6;
            drawOrganicLimb(2 * dir, -chestH - pelvisH + 4 + breath, armW, armW*0.8, limbL1, limbL2, cShirtDark, cShirtDark, swing * dir, elbowB, false, this.facing, true);
            
            // Capa ondeando independiente
            ctx.fillStyle = cCape;
            ctx.beginPath();
            ctx.moveTo(-3 * dir, -chestH - pelvisH + breath);
            ctx.quadraticCurveTo(-16 * dir - (swing * dir * 0.6), windEffect, -14 * dir - (swing * dir * 0.6) + windEffect, 16);
            ctx.lineTo(-4 * dir, 16);
            ctx.quadraticCurveTo(-6 * dir, windEffect, 3 * dir, -chestH - pelvisH + breath);
            ctx.fill();

            // Pierna trasera
            let kneeB = (swing * dir) < 0 ? Math.abs(swing) * 1.1 : 0;
            drawOrganicLimb(-1 * dir, 0, legW, legW*0.8, limbL1, limbL2, cPantsDark, cPantsDark, -swing * dir, kneeB, true, this.facing);

            // PELVIS
            ctx.fillStyle = cPantsDark;
            ctx.beginPath(); ctx.ellipse(0, -pelvisH/2, waistW/2.5, pelvisH/2, 0, 0, Math.PI*2); ctx.fill();

            // TÓRAX
            ctx.save();
            ctx.translate(0, -pelvisH);
            ctx.rotate(torsoTwist * dir * 0.5 + this.leanAngle);
            ctx.fillStyle = cShirt;
            ctx.beginPath(); 
            ctx.moveTo(-4 * dir, -chestH + breath);
            ctx.quadraticCurveTo(8 * dir, -chestH + 5 + breath, 5 * dir, 0); 
            ctx.lineTo(-5 * dir, 0); 
            ctx.lineTo(-4 * dir, -chestH + breath);
            ctx.fill();

            ctx.fillStyle = cBelt;
            ctx.beginPath(); ctx.moveTo(-5 * dir, -2); ctx.lineTo(5 * dir, -2); ctx.lineTo(4 * dir, 2); ctx.lineTo(-4 * dir, 2); ctx.fill();

            drawBackpack(dir, true); // Mochila lateral

            // Arma en reposo
            if (this.equipment.weapon && this.attackAnim === 0 && window.WeaponAssets && window.WeaponAssets[this.equipment.weapon]) {
                ctx.save();
                ctx.translate(-4 * dir, -8);
                ctx.rotate(dir === 1 ? -Math.PI/6 : Math.PI/6);
                if(dir === -1) ctx.scale(-1, 1);
                ctx.drawImage(window.WeaponAssets[this.equipment.weapon], -10, -15, 20, 20);
                ctx.restore();
            }

            // Pierna delantera
            let kneeF = (swing * dir) > 0 ? Math.abs(swing) * 1.1 : 0;
            drawOrganicLimb(1 * dir, pelvisH, legW, legW*0.8, limbL1, limbL2, cPants, cPantsDark, swing * dir, kneeF, true, this.facing);
            
            // CABEZA
            const headY = -chestH - 9 + breath;
            
            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.ellipse(1 * dir, headY + 5, 3, 4, (dir===1?Math.PI/8:-Math.PI/8), 0, Math.PI*2); ctx.fill();

            ctx.fillStyle = cSkin;
            ctx.beginPath();
            ctx.moveTo(-4 * dir, headY - 5);
            ctx.quadraticCurveTo(6 * dir, headY - 6, 8 * dir, headY - 1); 
            ctx.lineTo(9 * dir, headY + 1); 
            ctx.lineTo(6 * dir, headY + 3); 
            ctx.lineTo(7 * dir, headY + 5); 
            ctx.lineTo(4 * dir, headY + 8); 
            ctx.quadraticCurveTo(-4 * dir, headY + 7, -5 * dir, headY + 2); 
            ctx.fill();

            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.ellipse(-2 * dir, headY + 1, 2.5, 3.5, 0, 0, Math.PI*2); ctx.fill();

            // Ojo perfil (Esclerótica + Pupila + Parpadeo)
            if (isBlinking) {
                ctx.strokeStyle = '#2c3e50'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(3.5 * dir, headY - 1); ctx.lineTo(6.5 * dir, headY - 1); ctx.stroke();
            } else {
                ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.ellipse(4.5 * dir, headY - 1, 1.8, 2.5, 0, 0, Math.PI*2); ctx.fill();
                ctx.fillStyle = '#2c3e50';
                ctx.beginPath(); ctx.ellipse(5.5 * dir, headY - 1, 1, 1.8, 0, 0, Math.PI*2); ctx.fill();
            }
            
            ctx.strokeStyle = cHairDark; ctx.lineWidth = 1.5;
            ctx.beginPath(); 
            if (this.attackAnim > 0) {
                ctx.moveTo(3 * dir, headY - 4); ctx.lineTo(7 * dir, headY - 2.5);
                // Boca abierta perfil
                ctx.fillStyle = '#4a0000';
                ctx.beginPath(); ctx.ellipse(6.5 * dir, headY + 4, 1.5, 2.5, 0, 0, Math.PI*2); ctx.fill();
            } else {
                ctx.moveTo(3 * dir, headY - 3.5); ctx.quadraticCurveTo(5 * dir, headY - 4.5, 7 * dir, headY - 3);
            }
            ctx.stroke();
            
            // Pelo
            ctx.fillStyle = cHair;
            ctx.beginPath(); 
            ctx.ellipse(-2 * dir, headY - 3, 7, 8, 0, 0, Math.PI*2); 
            ctx.fill();
            ctx.beginPath(); 
            ctx.moveTo(-2 * dir, headY - 11);
            ctx.quadraticCurveTo(6 * dir, headY - 10, 8 * dir, headY - 5); 
            ctx.quadraticCurveTo(4 * dir, headY - 7, -2 * dir, headY - 11);
            ctx.fill();
            ctx.beginPath(); ctx.ellipse(-4 * dir, headY + 2, 2.5, 4, (dir===1?Math.PI/6:-Math.PI/6), 0, Math.PI*2); ctx.fill();

            // Brazo delantero
            if (!this.equipment.weapon && this.attackAnim === 0) {
                ctx.fillStyle = cArmor;
                ctx.beginPath(); ctx.ellipse(0, -chestH + 2 + breath, 4, 5, 0, 0, Math.PI*2); ctx.fill();
                
                let elbowF = Math.abs(swing) * 0.6;
                drawOrganicLimb(0, -chestH + 4 + breath, armW, armW*0.8, limbL1, limbL2, cShirt, cShirtDark, -swing * dir, elbowF, false, this.facing, true);
            }
            
            ctx.restore();
        }

        // --- SISTEMA DE ARMAS Y VFX DE ATAQUE ---
        if (this.equipment.weapon || this.attackAnim > 0) {
            ctx.save();
            
            let baseRotation, swingRotation;
            let shoulderX, shoulderY = -chestH - pelvisH + 4 + breath;

            if (this.facing === 'up') {
                shoulderX = shoulderW/2 - 1;
                baseRotation = -Math.PI / 1.8; 
                swingRotation = this.attackAnim * (Math.PI * 0.7); 
            } else if (this.facing === 'down') {
                shoulderX = shoulderW/2 - 1;
                baseRotation = Math.PI / 6; 
                swingRotation = this.attackAnim * (Math.PI * 0.7); 
            } else {
                let dir = this.facing === 'right' ? 1 : -1;
                shoulderX = 0;
                if (dir === -1) ctx.scale(-1, 1);
                baseRotation = -Math.PI / 2.5; 
                swingRotation = this.attackAnim * (Math.PI * 0.9); 
            }

            ctx.translate(shoulderX, shoulderY);

            // VFX: Rastro del arma (Swoosh Trail)
            if (this.attackAnim > 0.1 && this.equipment.weapon) {
                ctx.fillStyle = `rgba(255, 255, 255, ${this.attackAnim * 0.4})`;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.arc(0, 0, limbL1 + limbL2 + 20, baseRotation + swingRotation - 0.5, baseRotation + swingRotation + 0.2, false);
                ctx.lineTo(0, 0);
                ctx.fill();
            }

            ctx.rotate(baseRotation + swingRotation);

            ctx.fillStyle = cArmor;
            ctx.beginPath(); ctx.ellipse(0, -2, 4, 3, 0, 0, Math.PI*2); ctx.fill();

            let attackElbowBend = this.attackAnim * 60; 
            
            // Brazo de ataque (Manga ancha)
            ctx.fillStyle = cShirt;
            ctx.beginPath();
            ctx.moveTo(-armW*0.6, 0); ctx.lineTo(armW*0.6, 0);
            ctx.lineTo(armW*0.5, limbL1); ctx.lineTo(-armW*0.5, limbL1);
            ctx.fill();

            ctx.translate(0, limbL1);
            // Codo explícito
            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.arc(0, 0, armW/2, 0, Math.PI*2); ctx.fill();

            ctx.rotate(-attackElbowBend * Math.PI / 180);

            // Antebrazo desnudo
            ctx.fillStyle = cSkin;
            ctx.beginPath();
            ctx.moveTo(-armW*0.4, 0); ctx.lineTo(armW*0.4, 0);
            ctx.lineTo(armW*0.3, limbL2); ctx.lineTo(-armW*0.3, limbL2);
            ctx.fill();

            ctx.translate(0, limbL2);

            // Puño
            ctx.fillStyle = cSkinDark;
            ctx.beginPath(); ctx.ellipse(0, 0, armW*0.6, armW*0.6, 0, 0, Math.PI*2); ctx.fill();

            if (this.equipment.weapon) {
                if (!window.WeaponAssets) window.WeaponAssets = {};
                let wImg = window.WeaponAssets[this.equipment.weapon];
                
                if (!wImg) {
                    wImg = new Image();
                    wImg.src = typeof getIcon === 'function' ? getIcon(this.equipment.weapon) : '';
                    window.WeaponAssets[this.equipment.weapon] = wImg;
                }
                
                if (wImg && wImg.complete) {
                    ctx.drawImage(wImg, -14, -28, 28, 28);
                }
            }
            
            ctx.restore();
        }
        
        ctx.restore();
    }
};