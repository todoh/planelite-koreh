// planelite lite/underground.js

let currentPlane = 'surface';
let caveGrid = {};
let planeCooldown = 0;

function switchPlane(targetPlane, px, py) {
    currentPlane = targetPlane;
    planeCooldown = 50; // Reducido para transiciones más fluidas
    player.x = px;
    player.y = py;
    
    if (targetPlane === 'underground') {
        initUndergroundArea(px, py);
    }
    
    if(typeof updatePlaneVisibility === 'function') updatePlaneVisibility();
}

function updatePlaneVisibility() {
    for (let i = 0; i < worldEntities.length; i++) {
        const ent = worldEntities[i];
        const entPlane = ent.plane || 'surface';
        const isVisible = (entPlane === currentPlane);
        
        // Control de modelos 3D
        if (ent.mesh) {
            ent.mesh.visible = isVisible;
        }
        if (ent.sprite3D) {
            ent.sprite3D.visible = isVisible;
        }
        if (ent.modelGroup) {
            ent.modelGroup.visible = isVisible;
        }
    }
}