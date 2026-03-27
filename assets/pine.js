// planelite lite/assets/pine.js

// El pino ahora utiliza el motor procedural avanzado (treeSystem) para mayor potencia visual.
// La configuración 'pine' ya está definida en treeSystem_Config.js
// y la lógica de renderizado procedural de las ramas (pine_needles) está en treeSystem_Builder.js.

class PineTree {
    constructor(x, y, size) {
        // Aumentamos ligeramente el tamaño base como en el original para que sean imponentes
        let finalSize = size ? size * 1.2 : 120;
        
        // Al usar return, cuando el juego haga `new PineTree(...)`, 
        // en realidad obtendrá una instancia de la clase procedural Tree configurada como pino.
        return new Tree(x, y, finalSize, 'pine');
    }
}