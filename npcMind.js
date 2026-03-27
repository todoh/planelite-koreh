// planelite lite/npcMind.js

class NPCMind {
    constructor() {
        // Rasgos de personalidad del 0 al 100
        this.bravery = Math.floor(Math.random() * 100);
        this.friendliness = Math.floor(Math.random() * 100);
        this.energy = Math.floor(Math.random() * 100);
        
        // Atributos dinámicos
        this.stamina = 100;
        this.hunger = 0;

        // Sistema de memoria para futura integración con IA
        this.memory = {
            timesTalked: 0,
            events: []
        };
    }

    // Registra eventos que la IA usará como contexto para hablar
    addMemory(eventStr) {
        this.memory.events.push({ 
            time: typeof dayTime !== 'undefined' ? dayTime.toFixed(2) : '0.00', 
            event: eventStr 
        });
        
        // Límite de memoria para no saturar el guardado
        if (this.memory.events.length > 50) {
            this.memory.events.shift(); 
        }
    }
}