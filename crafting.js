// planelite lite/crafting.js

function renderCrafting() {
    const container = document.getElementById('craftingContainer');
    if (!container) return;
    
    // Título descriptivo adaptado a la pestaña
    container.innerHTML = '<div style="width: 100%; color:#aaa; font-weight:bold; margin-bottom: 5px;">Recetas Disponibles:</div>';
    
    // Botón Crafteo Hacha
    let canCraftAxe = player.inventory.stick >= 1 && player.inventory.stoneItem >= 2;
    let btnAxe = document.createElement('button');
    btnAxe.className = 'craft-btn';
    btnAxe.disabled = !canCraftAxe;
    btnAxe.innerText = 'Hacha (1 Palo, 2 Piedras)';
    btnAxe.onclick = () => {
        player.inventory.stick -= 1;
        player.inventory.stoneItem -= 2;
        player.inventory.axe = (player.inventory.axe || 0) + 1;
        updateUI();
    };
    container.appendChild(btnAxe);

    // Botón Crafteo Pico
    let canCraftPick = player.inventory.stick >= 1 && player.inventory.stoneItem >= 3;
    let btnPick = document.createElement('button');
    btnPick.className = 'craft-btn';
    btnPick.disabled = !canCraftPick;
    btnPick.innerText = 'Pico (1 Palo, 3 Piedras)';
    btnPick.onclick = () => {
        player.inventory.stick -= 1;
        player.inventory.stoneItem -= 3;
        player.inventory.pickaxe = (player.inventory.pickaxe || 0) + 1;
        updateUI();
    };
    container.appendChild(btnPick);

    // Botón Crafteo Antorcha
    let canCraftTorch = player.inventory.stick >= 1 && player.inventory.wood >= 1;
    let btnTorch = document.createElement('button');
    btnTorch.className = 'craft-btn';
    btnTorch.disabled = !canCraftTorch;
    btnTorch.innerText = 'Antorcha (1 Palo, 1 Madera)';
    btnTorch.onclick = () => {
        player.inventory.stick -= 1;
        player.inventory.wood -= 1;
        player.inventory.torch = (player.inventory.torch || 0) + 1;
        updateUI();
    };
    container.appendChild(btnTorch);

    // Botón Crafteo Cabaña
    let canCraftHut = player.inventory.wood >= 20;
    let btnHut = document.createElement('button');
    btnHut.className = 'craft-btn';
    btnHut.disabled = !canCraftHut;
    btnHut.innerText = 'Cabaña (20 Madera)';
    btnHut.onclick = () => {
        player.inventory.wood -= 20;
        player.inventory.hutItem = (player.inventory.hutItem || 0) + 1;
        updateUI();
    };
    container.appendChild(btnHut);

    // Botón Crafteo Bicicleta
    let canCraftBike = player.inventory.stick >= 4 && player.inventory.stoneItem >= 2;
    let btnBike = document.createElement('button');
    btnBike.className = 'craft-btn';
    btnBike.disabled = !canCraftBike;
    btnBike.innerText = 'Bicicleta (4 Palos, 2 Piedras)';
    btnBike.onclick = () => {
        player.inventory.stick -= 4;
        player.inventory.stoneItem -= 2;
        player.inventory.bicycle = (player.inventory.bicycle || 0) + 1;
        updateUI();
    };
    container.appendChild(btnBike);
}