// planelite lite/npcSchedules.js

class NPCSchedule {
    constructor(role) {
        this.role = role; // 'villager', 'samurai', etc.
    }

    // Devuelve el estado en el que debería estar el NPC según la hora global
    getCurrentState(timeOfDay) {
        // timeOfDay va de 0.0 a 1.0 (Ciclo de environment.js)
        if (timeOfDay >= 0.0 && timeOfDay < 0.20) {
            return 'SLEEP';
        } else if (timeOfDay >= 0.20 && timeOfDay < 0.30) {
            return 'SOCIALIZE';
        } else if (timeOfDay >= 0.30 && timeOfDay < 0.75) {
            return this.role === 'samurai' ? 'PATROL' : 'WORK';
        } else {
            return 'RETURN';
        }
    }
}