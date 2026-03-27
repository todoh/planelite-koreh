// planelite lite/footstepController.js
// Controlador para detectar el terreno 2D y disparar los sonidos de pasos

const FootstepController = {
    lastStepPosition: { x: 0, y: 0 },
    stepDistance: 60, // Distancia aumentada significativamente para bajar la cadencia (más lento)
    
    // Inicializa el controlador con la posición inicial del jugador
    init: function(initialPlayerPosition) {
        if (initialPlayerPosition) {
            this.lastStepPosition = { x: initialPlayerPosition.x, y: initialPlayerPosition.y };
        }
        console.log("FootstepController inicializado.");
    },

    // Esta función debe llamarse dentro del update de player.js (pasándole 'this')
    update: function(currentPosition) {
        if (!currentPosition) return;

        // 1. Calculamos cuánta distancia ha recorrido desde el último paso en 2D (X e Y)
        const dx = currentPosition.x - this.lastStepPosition.x;
        const dy = currentPosition.y - this.lastStepPosition.y;
        const distance = Math.hypot(dx, dy);

        // 2. Si ha recorrido la distancia necesaria, disparamos el paso
        if (distance >= this.stepDistance) {
            this.detectTerrainAndPlay(currentPosition);
            this.lastStepPosition = { x: currentPosition.x, y: currentPosition.y };
        }
    },

    // Lee el bioma actual del terreno matemático y reproduce el sonido
    detectTerrainAndPlay: function(position) {
        let materialType = 'grass'; // Sonido por defecto
        let biomeNameStr = 'Llanura'; // Bioma por defecto para la huella

        // Consultamos la función matemática de terrain.js para saber dónde estamos pisando
        if (typeof getTerrainData === 'function') {
            const terrainData = getTerrainData(position.x, position.y);
            
            if (terrainData && terrainData.biome) {
                const biomeName = terrainData.biome.name;
                biomeNameStr = biomeName;

                // Mapeamos el bioma a nuestros perfiles acústicos de stepSynthesizer.js
                if (biomeName === 'Desierto') {
                    materialType = 'sand';
                } else if (biomeName === 'Tundra') {
                    materialType = 'snow';
                } else if (biomeName === 'Monte') {
                    materialType = 'stone';
                } else if (biomeName === 'Pantano') {
                    materialType = 'water';
                } else if (biomeName === 'Llanura' || biomeName === 'Bosque Japones' || biomeName === 'Bosque Mediterraneo') {
                    materialType = 'grass';
                }
                
                // Si la elevación es menor que 0, significa que el jugador está en el agua
                if (terrainData.elevation < 0) {
                    materialType = 'water';
                }
            }
        }

        // Llamamos al sistema de huellas (Nuevo)
        if (typeof FootprintSystem !== 'undefined') {
            FootprintSystem.addFootprint(position.x, position.y, biomeNameStr);
        }

        // Llamamos al sistema de audio global para que suene
        if (typeof AudioSystem !== 'undefined') {
            const randomVol = 0.3 + (Math.random() * 0.2); 
            const randomPitch = 0.85 + (Math.random() * 0.2); // Pitch ligeramente más grave
            const variant = Math.floor(Math.random() * 3) + 1; // Elegir variante 1, 2 o 3

            // Pasamos el parámetro pitch al final
            AudioSystem.playGlobalSound(`paso_${materialType}_${variant}`, false, randomVol, randomPitch);
        }
    }
};