// vacaSynthesizer.js
// Generador procedural de sonido de mugido ("Muuu") para las vacas

const VacaSynthesizer = {
    // Genera el AudioBuffer específico para el mugido con variaciones de tono y duración
    generate: function(audioContext, pitchVariation, lengthVariation) {
        const sampleRate = audioContext.sampleRate;
        const duration = 1.6 * lengthVariation; // Duración variable
        const bufferSize = sampleRate * duration;
        
        const buffer = audioContext.createBuffer(1, bufferSize, sampleRate);
        const data = buffer.getChannelData(0);

        let phase = 0;
        let b0 = 0, b1 = 0;

        for (let i = 0; i < bufferSize; i++) {
            let t = i / sampleRate;
            let p = t / duration; // Progreso de 0 a 1

            // 1. Curva de Pitch (Frecuencia) con variabilidad aplicada
            let freq = (85 * pitchVariation) + Math.sin(p * Math.PI) * (45 * pitchVariation) - (p * 20);

            phase += (freq * Math.PI * 2) / sampleRate;
            
            // 2. Oscilador complejo (Cuerdas vocales bovinas)
            let osc = 0;
            for (let h = 1; h <= 6; h++) {
                osc += Math.sin(phase * h) / Math.pow(h, 1.2);
            }

            // 3. Envolvente de Volumen
            let env = 0;
            if (p < 0.2) env = p / 0.2; 
            else if (p < 0.7) env = 1.0; 
            else env = 1.0 - ((p - 0.7) / 0.3); 

            // 4. Filtro Formante (Garganta)
            let cutoff = 450 / (sampleRate / 2);
            b0 = (cutoff * osc) + ((1 - cutoff) * b0);
            b1 = (cutoff * b0) + ((1 - cutoff) * b1);

            // 5. Mezcla final
            data[i] = b1 * env * 0.6; 
        }

        return buffer;
    },

    // Inyecta varios sonidos generados en la caché del AudioSystem
    injectIntoAudioSystem: function(audioSystem) {
        if (!audioSystem.listener || !audioSystem.listener.context) {
            console.error("AudioSystem no está listo para la vaca.");
            return;
        }
        
        const context = audioSystem.listener.context;
        
        // Generamos 4 variantes distintas de forma procedural
        for (let variant = 1; variant <= 4; variant++) {
            const soundName = `vaca_moo_${variant}`;
            const pitchVar = 0.8 + (Math.random() * 0.4); // Tonos diferentes (graves y agudos)
            const lengthVar = 0.8 + (Math.random() * 0.5); // Duraciones diferentes
            
            const generatedBuffer = this.generate(context, pitchVar, lengthVar);
            audioSystem.soundsBuffer[soundName] = generatedBuffer;
            console.log(`Sonido sintetizado en caché: ${soundName}`);
        }
    }
};