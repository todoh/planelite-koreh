// planelite lite/assets/zebra.js

if (!Assets.zebra) {
    Assets.zebra = new Image();
    
    // SVG Realista: Proporciones de equino, cabeza estructurada y patrón de franjas detallado.
    const zebraSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150">
        <g stroke="#111" stroke-width="1.5" stroke-linejoin="round">
            <path d="M 55 85 Q 50 110 45 135 L 55 135 Q 60 110 65 85" fill="#a3a3a3"/>
            <path d="M 135 85 Q 130 110 125 135 L 135 135 Q 140 110 145 85" fill="#a3a3a3"/>
            
            <path d="M 35 60 Q 20 80 25 110" fill="none" stroke="#222" stroke-width="3"/>
            <path d="M 25 110 L 22 125 L 28 125 Z" fill="#222"/>

            <path d="M 40 50 C 40 25, 90 25, 130 40 C 145 45, 150 75, 140 85 C 120 95, 60 95, 40 80 C 30 70, 30 60, 40 50 Z" fill="#f4f4f4"/>
            
            <path d="M 115 45 C 130 20, 145 10, 160 15 C 175 20, 180 35, 170 45 C 160 55, 145 60, 135 80 C 120 80, 110 65, 115 45 Z" fill="#f4f4f4"/>
            
            <path d="M 162 20 C 175 22, 182 30, 172 42 L 160 30 Z" fill="#222"/>
            <circle cx="170" cy="28" r="1.5" fill="#000"/>
            
            <ellipse cx="150" cy="25" rx="2.5" ry="1.5" fill="#111"/>
            
            <path d="M 145 12 L 140 0 L 150 5 Z" fill="#f4f4f4"/>
            <path d="M 152 15 L 155 3 L 160 10 Z" fill="#f4f4f4"/>

            <path d="M 115 45 Q 130 15 145 10 L 150 15 Q 135 25 125 50 Z" fill="#222"/>

            <path d="M 45 80 Q 40 110 35 140 L 45 140 Q 55 110 60 80" fill="#f4f4f4"/>
            <path d="M 125 80 Q 120 110 115 140 L 125 140 Q 135 110 140 80" fill="#f4f4f4"/>
            
            <rect x="35" y="135" width="10" height="5" fill="#111"/>
            <rect x="115" y="135" width="10" height="5" fill="#111"/>
            <rect x="45" y="130" width="10" height="5" fill="#111"/>
            <rect x="125" y="130" width="10" height="5" fill="#111"/>

            <g stroke="#111" fill="none" stroke-linecap="round">
                <path d="M 125 45 L 140 25" stroke-width="2.5"/>
                <path d="M 130 55 L 150 35" stroke-width="3"/>
                <path d="M 135 65 L 155 45" stroke-width="3.5"/>
                
                <path d="M 115 40 Q 110 60 115 85" stroke-width="4"/>
                <path d="M 100 35 Q 95 60 100 88" stroke-width="5"/>
                <path d="M 85 32 Q 80 60 85 90" stroke-width="4.5"/>
                <path d="M 70 32 Q 65 60 70 90" stroke-width="4"/>
                <path d="M 55 35 Q 50 60 55 85" stroke-width="3.5"/>
                <path d="M 45 45 Q 40 60 45 75" stroke-width="2.5"/>
                
                <path d="M 40 95 L 55 95" stroke-width="2"/>
                <path d="M 38 105 L 53 105" stroke-width="2"/>
                <path d="M 36 115 L 51 115" stroke-width="2"/>
                
                <path d="M 120 95 L 135 95" stroke-width="2"/>
                <path d="M 118 105 L 133 105" stroke-width="2"/>
                <path d="M 116 115 L 131 115" stroke-width="2"/>
            </g>
        </g>
    </svg>`;
    
    Assets.zebra.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(zebraSvg);
}

class Zebra {
    constructor(x, y, size) {
        this.x = x; 
        this.y = y; 
        this.size = size;
        this.active = true; 
        this.health = 5;
        this.speed = 0.8; 
        
        // Físicas y Colisiones (Ajustes para que no sea un fantasma)
        this.type = 'animal';
        this.isSolid = true; // Flag estándar para detener al jugador en muchos motores
        this.solid = true;   // Flag alternativo por compatibilidad
        this.radius = size * 0.7; // Radio del cuerpo rígido
        this.vx = 0;
        this.vy = 0;
        
        // Comportamiento / IA
        this.state = 'idle';
        this.stateTimer = Math.random() * 100 + 50;
        this.targetX = x; 
        this.targetY = y;
        
        // Animación
        this.moveTimer = 0;
        this.facingLeft = false;
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.facingLeft) ctx.scale(-1, 1);
        
        let bounce = 0;
        if (this.state === 'wandering') {
            bounce = Math.abs(Math.sin(this.moveTimer)) * 3;
        }

        const renderWidth = this.size * 2.8;
        const renderHeight = this.size * 2.1;
        
        // Sombra de oclusión
        ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
        ctx.beginPath();
        ctx.ellipse(0, renderHeight * 0.35, renderWidth * 0.35, renderHeight * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Dibujar el modelo
        ctx.drawImage(Assets.zebra, -renderWidth/2, -renderHeight/2 - bounce, renderWidth, renderHeight);
        
        ctx.restore();
    }

    update(deltaTime = 1, entities = []) {
        if (!this.active) return;

        this.stateTimer -= deltaTime;

        if (this.state === 'idle') {
            this.vx *= 0.8;
            this.vy *= 0.8;

            if (this.stateTimer <= 0) {
                this.state = 'wandering';
                this.stateTimer = Math.random() * 150 + 100;
                
                this.targetX = this.x + (Math.random() - 0.5) * 200;
                this.targetY = this.y + (Math.random() - 0.5) * 200;
            }
        } else if (this.state === 'wandering') {
            this.moveTimer += 0.15 * deltaTime;
            
            let dx = this.targetX - this.x;
            let dy = this.targetY - this.y;
            let dist = Math.hypot(dx, dy);
            
            if (dist > 5) {
                this.vx += (dx / dist) * 0.05 * deltaTime;
                this.vy += (dy / dist) * 0.05 * deltaTime;
                
                if (dx < 0) this.facingLeft = true;
                else if (dx > 0) this.facingLeft = false;
            } else {
                this.state = 'idle';
                this.stateTimer = Math.random() * 200 + 100; 
            }

            const currentSpeed = Math.hypot(this.vx, this.vy);
            if (currentSpeed > this.speed) {
                this.vx = (this.vx / currentSpeed) * this.speed;
                this.vy = (this.vy / currentSpeed) * this.speed;
            }
        }

        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        // Resolver colisiones con el entorno y el jugador
        if (entities && entities.length > 0) {
            this.resolveCollisions(entities);
        }
    }

    resolveCollisions(entities) {
        for (let entity of entities) {
            if (entity === this || !entity.active || !entity.radius) continue;

            let dx = this.x - entity.x;
            let dy = this.y - entity.y;
            let distance = Math.hypot(dx, dy);
            let minDistance = this.radius + entity.radius;

            if (distance < minDistance) {
                let overlap = minDistance - distance;
                
                if (distance === 0) {
                    dx = Math.random() - 0.5;
                    dy = Math.random() - 0.5;
                    distance = Math.hypot(dx, dy);
                }

                // Vector de empuje
                let pushX = (dx / distance) * overlap * 0.5;
                let pushY = (dy / distance) * overlap * 0.5;

                // Empujar la cebra hacia afuera
                this.x += pushX;
                this.y += pushY;
                
                // CRÍTICO: Si la entidad es el jugador u otro objeto sólido, lo empuja también (Física Bidireccional)
                // Esto elimina el efecto "fantasma" permitiendo que la cebra actúe como una pared móvil.
                if (entity.type === 'player' || entity.isSolid || entity.solid) {
                    entity.x -= pushX;
                    entity.y -= pushY;
                }
                
                this.vx *= 0.5;
                this.vy *= 0.5;
            }
        }
    }
    
    // Método auxiliar común para motores 2D que buscan cajas de colisión estrictas
    getBounds() {
        return {
            x: this.x - this.radius,
            y: this.y - this.radius,
            width: this.radius * 2,
            height: this.radius * 2
        };
    }
}