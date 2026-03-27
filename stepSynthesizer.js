// stepSynthesizer.js
// Generador procedural de sonido de pasos para múltiples superficies

const StepSynthesizer = {
    // Definimos los distintos materiales y sus propiedades acústicas
    // Ajustes enfocados en máxima suavidad y reducción de medios
    materials: {
        grass:   { duration: 0.40, decay: 18, tone: 0.15, noiseVol: 0.60, thudVol: 0.01, doubleStep: true }, 
        stone:   { duration: 0.30, decay: 25, tone: 0.25, noiseVol: 0.25, thudVol: 0.10, doubleStep: true }, 
        sand:    { duration: 0.45, decay: 12, tone: 0.08, noiseVol: 0.50, thudVol: 0.03, doubleStep: false }, 
        snow:    { duration: 0.40, decay: 18, tone: 0.30, noiseVol: 0.40, thudVol: 0.05, doubleStep: true }, 
        water:   { duration: 0.50, decay: 10, tone: 0.05, noiseVol: 0.25, thudVol: 0.20, doubleStep: false }, 
        wood:    { duration: 0.35, decay: 22, tone: 0.20, noiseVol: 0.15, thudVol: 0.10, doubleStep: true }, 
        default: { duration: 0.35, decay: 18, tone: 0.15, noiseVol: 0.35, thudVol: 0.05, doubleStep: true }
    },

    // Genera el AudioBuffer específico para un material
    generate: function(audioContext, materialName) {
        const config = this.materials[materialName] || this.materials.default;
        const sampleRate = audioContext.sampleRate;
        const bufferSize = sampleRate * config.duration;
        
        const buffer = audioContext.createBuffer(1, bufferSize, sampleRate);
        const data = buffer.getChannelData(0);

        let lastOut = 0; 
        let lastOut2 = 0; 

        for (let i = 0; i < bufferSize; i++) {
            let t = i / sampleRate;

            // --- CAPA 1: FRICCIÓN (El zapato contra el material) ---
            let noise = (Math.random() * 2) - 1;
            
            // Filtro pasa-bajos de 2º orden
            lastOut = (config.tone * noise) + ((1 - config.tone) * lastOut);
            lastOut2 = (config.tone * lastOut) + ((1 - config.tone) * lastOut2);
            
            // CORTE DE MEDIOS (Mid-Scoop matemático):
            // Restamos una parte de la diferencia entre las capas del filtro para hundir el centro
            let midFrequencies = lastOut - lastOut2;
            let scoopedNoise = lastOut2 - (midFrequencies * 0.6);
            
            // Ataque extremadamente lento y suave (crea un efecto "swish" de roce)
            let noiseAttack = Math.min(1.0, t * 20); 
            let noiseEnvelope = noiseAttack * Math.exp(-t * config.decay); 
            
            // Separación de talón/punta más espaciada para que suene más lento
            if (config.doubleStep && t > 0.18) {
                let t2 = t - 0.18;
                let attack2 = Math.min(1.0, t2 * 40);
                noiseEnvelope += attack2 * Math.exp(-t2 * (config.decay * 1.5)) * 0.20;
            }

            let textureLayer = scoopedNoise * noiseEnvelope * config.noiseVol;


            // --- CAPA 2: IMPACTO (El "Thud", ahora muy sutil y grave) ---
            let thudFreq = 25 + 20 * Math.exp(-t * 15); // Frecuencia aún más baja (subgrave)
            let thudWave = Math.sin(2 * Math.PI * thudFreq * t);
            
            // Ataque suavizado para el impacto
            let thudAttack = Math.min(1.0, t * 30);
            let thudEnvelope = thudAttack * Math.exp(-t * (config.decay * 1.2));
            
            let thudLayer = thudWave * thudEnvelope * config.thudVol;


            // --- MEZCLA FINAL ---
            data[i] = textureLayer + thudLayer; 
        }

        return buffer;
    },

    // Inyecta TODOS los sonidos de los materiales en la caché del AudioSystem
    injectAllIntoAudioSystem: function(audioSystem) {
        if (!audioSystem.listener || !audioSystem.listener.context) {
            console.error("AudioSystem no está listo. Inicialízalo primero.");
            return;
        }
        
        const context = audioSystem.listener.context;
        
        for (const material in this.materials) {
            // Generamos 3 variantes distintas de ruido por cada material
            for (let variant = 1; variant <= 3; variant++) {
                const soundName = `paso_${material}_${variant}`;
                const generatedBuffer = this.generate(context, material);
                audioSystem.soundsBuffer[soundName] = generatedBuffer;
                console.log(`Sonido sintetizado en caché: ${soundName}`);
            }
        }
    }
};