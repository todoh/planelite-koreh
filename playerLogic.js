// planelite lite/playerLogic.js

function updatePlayer(p) {
    let dx = 0;
    let dy = 0;

    // --- SISTEMA DE STAMINA Y SPRINT ---
    if (p.isSprinting && p.stamina > 0 && p.isMoving) {
        p.speed = p.baseSpeed * 1.8; 
        p.stamina -= 0.8; 
        if (p.stamina <= 0) {
            p.stamina = 0;
            p.isSprinting = false; 
        }
    } else {
        p.speed = p.baseSpeed;
        if (!p.isSprinting && p.stamina < p.maxStamina) {
            p.stamina += 0.4; 
            if (p.stamina > p.maxStamina) p.stamina = p.maxStamina;
        }
    }
    
    // --- FÍSICA EMERGENTE: RESISTENCIA AL VIENTO ---
    let windModX = 0;
    let windModY = 0;
    if (typeof WeatherSystem !== 'undefined') {
        // El viento empuja levemente en su dirección
        windModX = Math.cos(WeatherSystem.windAngle) * WeatherSystem.windForce;
        windModY = Math.sin(WeatherSystem.windAngle) * WeatherSystem.windForce;
    }

    if (typeof updateUI === 'function') updateUI();

    // --- LÓGICA DE MOVIMIENTO ---
    if (typeof keys !== 'undefined') {
        if (keys.w) dy -= p.speed;
        if (keys.s) dy += p.speed;
        if (keys.a) dx -= p.speed;
        if (keys.d) dx += p.speed;
    }

    // Aplicar influencia del viento al movimiento final
    if (dx !== 0) dx += windModX;
    if (dy !== 0) dy += windModY;

    if (typeof targetPos !== 'undefined' && targetPos) {
        const diffX = targetPos.x - p.x;
        const diffY = targetPos.y - p.y;
        const distance = Math.sqrt(diffX * diffX + diffY * diffY);
        
        if (distance > p.speed) {
            dx = (diffX / distance) * p.speed + windModX;
            dy = (diffY / distance) * p.speed + windModY;
        } else {
            targetPos = null;
        }
    }

    // --- COLISIONES ---
    let hitboxSize = p.size * 0.5; 
    
    if (dx !== 0 && typeof checkCollision === 'function' && !checkCollision(p.x + dx - hitboxSize/2, p.y - hitboxSize/2, hitboxSize)) {
        p.x += dx;
    }
    if (dy !== 0 && typeof checkCollision === 'function' && !checkCollision(p.x - hitboxSize/2, p.y + dy - hitboxSize/2, hitboxSize)) {
        p.y += dy;
    }

    p.isMoving = (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1);
    if (!p.isMoving) p.isSprinting = false;

    // --- DETERMINAR DIRECCIÓN Y FÍSICAS SECUNDARIAS ---
    let targetLean = 0;
    if (p.isMoving) {
        if (Math.abs(dx) > Math.abs(dy)) {
            p.facing = dx > 0 ? 'right' : 'left';
            p.facingRight = dx > 0;
            targetLean = dx > 0 ? 0.15 : -0.15;
        } else {
            p.facing = dy > 0 ? 'down' : 'up';
            targetLean = dy > 0 ? -0.1 : 0.15;
        }
        p.moveTimer += p.isSprinting ? 0.35 : 0.22; 
        
        let dustChance = p.isSprinting ? 0.6 : 0.3;
        if (Math.random() < dustChance) {
            p.particles.push({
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
        p.moveTimer += (0 - p.moveTimer) * 0.15; 
    }

    p.leanAngle += (targetLean - p.leanAngle) * 0.2;

    for (let i = p.particles.length - 1; i >= 0; i--) {
        let part = p.particles[i];
        part.ox += part.vx;
        part.oy += part.vy;
        part.life -= 0.05;
        if (part.life <= 0) p.particles.splice(i, 1);
    }

    p.blinkTimer--;
    if (p.blinkTimer <= 0) p.blinkTimer = Math.random() * 150 + 50; 

    if (p.attackTimer > 0) {
        p.attackTimer--;
        let progress = 1 - (p.attackTimer / 20); 
        p.attackAnim = Math.sin(progress * Math.PI);
    } else {
        p.attackAnim = 0;
        if (typeof window !== 'undefined' && window.isRightMouseDown && typeof triggerAttack === 'function') {
            triggerAttack();
        }
    }

    if (typeof FootstepController !== 'undefined') {
        FootstepController.update(p);
    }

    if (typeof AudioSystem !== 'undefined' && AudioSystem.listener) {
        let terr = typeof getTerrainData === 'function' ? getTerrainData(p.x, p.y) : { elevation: 0 };
        AudioSystem.updateListenerPosition(p.x, terr.elevation, p.y);
    }
}