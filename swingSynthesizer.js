// swingSynthesizer.js
// Generador procedural de sonido de "swoosh" (puñetazo/corte de aire) para ataques

const SwingSynthesizer = {
    // Genera el AudioBuffer específico para el corte de aire
    generate: function(audioContext, speedVariation) {
        const sampleRate = audioContext.sampleRate;
        const duration = 0.15; // Muy corto, como un puñetazo o latigazo rápido
        const bufferSize = sampleRate * duration;
        
        const buffer = audioContext.createBuffer(1, bufferSize, sampleRate);
        const data = buffer.getChannelData(0);

        let b0 = 0, b1 = 0, b2 = 0;
        let phase = 0;

        for (let i = 0; i < bufferSize; i++) {
            let t = i / sampleRate;
            let progress = i / bufferSize;

            // 1. EL PUÑETAZO (Fuerza física / Músculo)
            // Una onda senoidal que cae rápidamente en frecuencia (Pitch Drop rápido)
            let freq = 160 * Math.exp(-t * 35); // Cae de agudo a grave rapidísimo
            phase += (freq * Math.PI * 2) / sampleRate;
            let punch = Math.sin(phase) * Math.exp(-t * 25); // Decae en volumen bruscamente

            // 2. EL CORTE DE AIRE (Latigazo limpio)
            let noise = (Math.random() * 2) - 1;
            
            // Filtro pasa-bajos de 3 polos encadenado
            // Pule el ruido para que suene a viento limpio y no a arena/estática.
            // El corte sube y baja formando matemáticamente la curva del "fiuuu".
            let cutoff = 0.03 + 0.35 * Math.pow(Math.sin(progress * Math.PI), 2);
            
            b0 = (cutoff * noise) + ((1 - cutoff) * b0);
            b1 = (cutoff * b0) + ((1 - cutoff) * b1);
            b2 = (cutoff * b1) + ((1 - cutoff) * b2);

            // Envolvente extremadamente afilada para concentrar el latigazo del aire en el centro
            let whooshEnv = Math.pow(Math.sin(progress * Math.PI), 4);
            let whoosh = b2 * whooshEnv * 2.0; // Volumen del aire bajado (antes 3.5)

            // Mezcla final controlada por la variación de velocidad y atenuada globalmente para bajar los dB
            data[i] = (punch * 0.4 + whoosh) * speedVariation * 0.5; 
        }

        return buffer;
    },

    // Inyecta los sonidos generados en la caché del AudioSystem
    injectAllIntoAudioSystem: function(audioSystem) {
        if (!audioSystem.listener || !audioSystem.listener.context) {
            console.error("AudioSystem no está listo. Inicialízalo primero.");
            return;
        }
        
        const context = audioSystem.listener.context;
        
        // Generamos 3 variantes distintas de puñetazo/corte de aire
        for (let variant = 1; variant <= 3; variant++) {
            const soundName = `swing_${variant}`;
            // Variamos ligeramente el "pitch" matemático en cada versión para evitar repetitividad
            const speedVariation = 0.85 + (variant * 0.1); 
            const generatedBuffer = this.generate(context, speedVariation);
            audioSystem.soundsBuffer[soundName] = generatedBuffer;
            console.log(`Sonido sintetizado en caché: ${soundName}`);
        }
    }
};