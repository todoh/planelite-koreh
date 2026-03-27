// planelite lite/footprintSystem.js

const FootprintSystem = {
    footprints: [],
    maxFootprints: 150, // Límite para no sobrecargar la memoria
    isLeftFoot: true,

    addFootprint: function(x, y, biomeName) {
        let color = null;
        
        // Filtramos solo los biomas donde se dejan huellas
        if (biomeName === 'Desierto') color = 'rgba(139, 69, 19, 0.18)'; // Arena hundida
        else if (biomeName === 'Tundra') color = 'rgba(120, 140, 160, 0.25)'; // Nieve aplastada
        else if (biomeName === 'Pantano') color = 'rgba(20, 15, 5, 0.4)'; // Barro oscuro

        if (!color) return; // Si no es uno de estos biomas, no deja huella

        // Determinar rotación de la huella basada en la dirección del jugador
        let angle = 0;
        if (player.facing === 'up') angle = Math.PI;
        else if (player.facing === 'down') angle = 0;
        else if (player.facing === 'left') angle = Math.PI / 2;
        else if (player.facing === 'right') angle = -Math.PI / 2;

        // Desplazamiento lateral para alternar pie izquierdo y derecho
        const offsetDist = 5;
        const perpAngle = angle + Math.PI / 2;
        const offsetX = Math.cos(perpAngle) * (this.isLeftFoot ? -offsetDist : offsetDist);
        const offsetY = Math.sin(perpAngle) * (this.isLeftFoot ? -offsetDist : offsetDist);

        this.footprints.push({
            x: x + offsetX,
            y: y + offsetY,
            angle: angle,
            color: color,
            life: 1.0,      // Empieza totalmente visible
            decay: 0.003    // Velocidad de desvanecimiento por frame
        });

        this.isLeftFoot = !this.isLeftFoot; // Alterna pie

        if (this.footprints.length > this.maxFootprints) {
            this.footprints.shift();
        }
    },

    update: function() {
        for (let i = this.footprints.length - 1; i >= 0; i--) {
            let fp = this.footprints[i];
            fp.life -= fp.decay;
            if (fp.life <= 0) {
                this.footprints.splice(i, 1);
            }
        }
    },

    draw: function(ctx) {
        for (let fp of this.footprints) {
            ctx.save();
            ctx.translate(fp.x, fp.y);
            ctx.rotate(fp.angle);
            
            ctx.globalAlpha = fp.life;
            ctx.fillStyle = fp.color;
            
            // Abriendo la función del canvas para la suela del zapato
            // Parte delantera del pie (puntera)
            ctx.beginPath();
            ctx.ellipse(0, -3, 2.5, 4, 0, 0, Math.PI * 2); 
            ctx.fill();
            
            // Parte trasera del pie (talón)
            ctx.beginPath();
            ctx.ellipse(0, 3, 2, 2.5, 0, 0, Math.PI * 2); 
            ctx.fill();

            ctx.restore();
        }
    }
};