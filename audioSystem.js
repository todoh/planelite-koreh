// audioSystem.js
// Gestor de sonido espacial usando Three.js

const AudioSystem = {
    listener: null,
    audioLoader: null,
    soundsBuffer: {}, // Caché para almacenar los sonidos cargados y no recargarlos

    // 1. Inicializar el sistema
    init: function(camera) {
        // Creamos el listener ("los oídos")
        this.listener = new THREE.AudioListener();
        
        // Lo añadimos a la cámara SOLO si la función add existe
        if (camera && typeof camera.add === 'function') {
            camera.add(this.listener);
        }

        // Creamos el cargador de archivos de audio
        this.audioLoader = new THREE.AudioLoader();
        console.log("Sistema de Audio Espacial inicializado.");
    },

    // 2. Precargar un sonido (mp3, ogg, wav) para usarlo más tarde
    loadSound: function(name, url) {
        this.audioLoader.load(url, (buffer) => {
            this.soundsBuffer[name] = buffer;
            console.log(`Sonido cargado en caché: ${name}`);
        }, undefined, (error) => {
            console.error(`Error cargando el sonido ${name}:`, error);
        });
    },

    // 3. Añadir sonido espacial (3D/estéreo) a un objeto del mundo (Mesh)
    attachSpatialSound: function(mesh, soundName, options = {}) {
        if (!this.listener) {
            console.error("AudioSystem no está inicializado. Llama a AudioSystem.init(camera) primero.");
            return null;
        }

        const sound = new THREE.PositionalAudio(this.listener);
        
        // Configuraciones predeterminadas o personalizadas
        const loop = options.loop !== undefined ? options.loop : false;
        const refDistance = options.refDistance || 10; 
        const maxDistance = options.maxDistance || 50; 
        const volume = options.volume || 1.0;
        const autoplay = options.autoplay !== undefined ? options.autoplay : false;
        const pitch = options.pitch !== undefined ? options.pitch : 1.0;
        const rolloffFactor = options.rolloffFactor !== undefined ? options.rolloffFactor : 1.0;
        const distanceModel = options.distanceModel || 'inverse';

        // Verificar si el sonido ya está en caché
        if (this.soundsBuffer[soundName]) {
            sound.setBuffer(this.soundsBuffer[soundName]);
            sound.setRefDistance(refDistance);
            sound.setMaxDistance(maxDistance);
            sound.setRolloffFactor(rolloffFactor);
            sound.setDistanceModel(distanceModel);
            sound.setLoop(loop);
            sound.setVolume(volume);
            sound.setPlaybackRate(pitch);
            
            // Añadimos el emisor de sonido al objeto 3D, si este lo permite
            if (mesh && typeof mesh.add === 'function') {
                mesh.add(sound);
            }

            if (autoplay) {
                // Los navegadores bloquean el audio automático sin interacción previa
                if (this.listener.context.state === 'suspended') {
                    this.listener.context.resume();
                }
                sound.play();
            }

            return sound;
        } else {
            console.warn(`El sonido '${soundName}' no está precargado. Usa loadSound primero.`);
            return null;
        }
    },

    // 4. Reproducir un sonido global (UI, música de fondo, etc. No es espacial)
    playGlobalSound: function(soundName, loop = false, volume = 1.0, pitch = 1.0) {
        if (!this.listener) return null;

        const globalSound = new THREE.Audio(this.listener);
        
        if (this.soundsBuffer[soundName]) {
            globalSound.setBuffer(this.soundsBuffer[soundName]);
            globalSound.setLoop(loop);
            globalSound.setVolume(volume);
            globalSound.setPlaybackRate(pitch); 
            
            if (this.listener.context.state === 'suspended') {
                this.listener.context.resume();
            }
            globalSound.play();
            return globalSound;
        } else {
            return null;
        }
    },

    // 5. ACTUALIZAR POSICIÓN DE LOS OÍDOS (CRÍTICO PARA PANORÁMICA Y DISTANCIA 3D)
    updateListenerPosition: function(x, y, z) {
        if (this.listener) {
            this.listener.position.set(x, y, z);
            // Forzar actualización de la matriz espacial de Web Audio
            this.listener.updateMatrixWorld(true);
        }
    },
    
    // 6. Método auxiliar para desbloquear el audio del navegador
    unlockAudio: function() {
        if (this.listener && this.listener.context.state === 'suspended') {
            this.listener.context.resume();
            console.log("Audio del navegador desbloqueado.");
        }
    }
};