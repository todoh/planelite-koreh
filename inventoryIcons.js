// --- GENERADOR DE ICONOS 3D PARA EL INVENTARIO ---
const iconCache = {};
let tempRenderer, tempScene, tempCam, tempLight;

// --- SISTEMA DE ICONOS 2D UNIFICADO ---
// Sustituye el antiguo renderizador 3D para optimizar memoria
// Reutiliza los SVGs existentes generados en inventory.js

function get3DIcon(itemType) {
    // Al haber eliminado el renderizado 3D de iconos, 
    // redirigimos las peticiones (como las del trueque de NPCs)
    // directamente al sistema nativo 2D de interfaz.
    
    if (typeof getIcon === 'function') {
        return getIcon(itemType);
    }
    
    // Fallback de seguridad en caso de fallo
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="rgba(255,255,255,0.2)"/></svg>`);
}