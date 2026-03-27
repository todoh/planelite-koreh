// planelite lite/inventory.js

const InventoryIcons = {
    'apple': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="22" r="14" fill="#c0392b"/><path d="M20 8 Q25 2 30 8" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`),
    'pear': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="24" rx="12" ry="14" fill="#a4de02"/><circle cx="20" cy="14" r="8" fill="#a4de02"/><path d="M20 6 Q25 0 30 6" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`),
    'lemon': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="20" rx="14" ry="10" fill="#f1c40f"/><path d="M20 10 Q25 4 30 10" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`),
    'orange': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#e67e22"/><path d="M20 6 Q25 0 30 6" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`),
    'berry': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#e53935"/><path d="M20 8 Q25 2 30 8" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`),
    'mushroom': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="16" y="20" width="8" height="16" rx="4" fill="#eeeeee"/><path d="M 4 20 Q 20 0 36 20 Z" fill="#e53935"/></svg>`),
    'meat': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="6" y="16" width="28" height="8" rx="4" fill="#eeeeee"/><circle cx="8" cy="16" r="4" fill="#eeeeee"/><circle cx="8" cy="24" r="4" fill="#eeeeee"/><circle cx="32" cy="16" r="4" fill="#eeeeee"/><circle cx="32" cy="24" r="4" fill="#eeeeee"/><rect x="12" y="10" width="16" height="20" rx="4" fill="#e74c3c"/></svg>`),
    'egg': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="10" ry="14" fill="#fffaf0"/><path d="M 12 20 Q 20 10 28 20 Q 20 30 12 20 Z" fill="rgba(0,0,0,0.05)"/></svg>`),
    'stick': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="18" y="4" width="4" height="32" rx="2" fill="#5d4037"/></svg>`),
    'axe': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="18" y="4" width="4" height="32" rx="2" fill="#8d6e63"/><path d="M22 6 L34 10 L32 20 Z" fill="#78909c"/></svg>`),
    'pickaxe': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="18" y="4" width="4" height="32" rx="2" fill="#8d6e63"/><path d="M10 10 Q20 2 30 10 L20 14 Z" fill="#78909c"/></svg>`),
    'torch': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="18" y="16" width="4" height="20" rx="2" fill="#8d6e63"/><path d="M20 4 Q25 10 20 16 Q15 10 20 4 Z" fill="#ff8800"/></svg>`),
    'stoneItem': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><polygon points="20,4 34,14 30,34 10,34 6,14" fill="#90a4ae"/></svg>`),
    'wood': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="4" y="12" width="32" height="16" rx="4" fill="#5d4037"/><ellipse cx="10" cy="20" rx="4" ry="8" fill="#d7ccc8"/><ellipse cx="30" cy="20" rx="4" ry="8" fill="#5d4037"/></svg>`),
    'hutItem': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="10" y="20" width="20" height="16" fill="#8b5a2b"/><polygon points="20,4 34,20 6,20" fill="#c2a878"/></svg>`),
    'bicycle': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="10" cy="28" r="8" stroke="#111" stroke-width="2" fill="none"/><circle cx="30" cy="28" r="8" stroke="#111" stroke-width="2" fill="none"/><line x1="10" y1="28" x2="20" y2="16" stroke="#3498db" stroke-width="2"/><line x1="30" y1="28" x2="25" y2="12" stroke="#3498db" stroke-width="2"/><line x1="20" y1="16" x2="30" y2="16" stroke="#3498db" stroke-width="2"/><line x1="20" y1="16" x2="25" y2="28" stroke="#3498db" stroke-width="2"/></svg>`),
    'seed_lemon': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="6" ry="10" fill="#fff9c4" stroke="#fbc02d" stroke-width="1"/><path d="M20 12 Q25 6 30 12" stroke="#388e3c" stroke-width="2" fill="none"/><path d="M20 12 Q15 6 10 12" stroke="#388e3c" stroke-width="2" fill="none"/></svg>`),
    'wheat': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M 20 35 L 20 10" stroke="#d4ac0d" stroke-width="2"/><ellipse cx="16" cy="20" rx="3" ry="6" fill="#f1c40f" transform="rotate(-30 16 20)"/><ellipse cx="24" cy="20" rx="3" ry="6" fill="#f1c40f" transform="rotate(30 24 20)"/><ellipse cx="16" cy="12" rx="3" ry="6" fill="#f1c40f" transform="rotate(-30 16 12)"/><ellipse cx="24" cy="12" rx="3" ry="6" fill="#f1c40f" transform="rotate(30 24 12)"/><ellipse cx="20" cy="6" rx="3" ry="6" fill="#f1c40f"/></svg>`),
    'seed_wheat': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><ellipse cx="20" cy="20" rx="4" ry="8" fill="#d4ac0d"/><ellipse cx="12" cy="24" rx="3" ry="6" fill="#d4ac0d" transform="rotate(-20 12 24)"/><ellipse cx="28" cy="24" rx="3" ry="6" fill="#d4ac0d" transform="rotate(20 28 24)"/></svg>`),
    'cannabis': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M 20 35 L 20 20" stroke="#2e7d32" stroke-width="2"/><path d="M 20 20 Q 25 5 20 5 Q 15 5 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 30 10 32 15 Q 30 25 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 10 10 8 15 Q 10 25 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 35 20 35 25 Q 25 30 20 20 Z" fill="#4caf50"/><path d="M 20 20 Q 5 20 5 25 Q 15 30 20 20 Z" fill="#4caf50"/></svg>`),
    'seed_cannabis': 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="4" fill="#6d4c41"/><circle cx="14" cy="22" r="3" fill="#5d4037"/><circle cx="26" cy="24" r="3" fill="#4e342e"/></svg>`)
};

function getIcon(itemType) {
    if (!itemType || typeof itemType !== 'string') {
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="rgba(255,255,255,0.2)"/></svg>`);
    }

    if (itemType.startsWith('flower_')) {
        return Assets[itemType] ? Assets[itemType].src : '';
    }
    
    return InventoryIcons[itemType] || 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="rgba(255,255,255,0.2)"/></svg>`);
}

function toggleInventory() {
    const bar = document.getElementById('inventoryBar');
    const icon = document.getElementById('inventoryIcon');
    if (bar.classList.contains('expanded')) {
        bar.classList.remove('expanded');
        icon.innerText = '▲ Abrir Menú ▲';
    } else {
        bar.classList.add('expanded');
        icon.innerText = '▼ Cerrar Menú ▼';
    }
}

function switchTab(tabId, event) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    if (event) {
        event.currentTarget.classList.add('active');
    }
    
    const targetContainer = document.getElementById(tabId + 'Container');
    if (targetContainer) {
        targetContainer.classList.add('active');
    }
}

function updateUI() {
    const hpFill = document.getElementById('hpFill');
    const modalHp = document.getElementById('modalHp');
    const staminaFill = document.getElementById('staminaFill');
    
    if (hpFill) hpFill.style.width = player.health + '%';
    if (modalHp) modalHp.innerText = Math.floor(player.health);
    if (staminaFill) staminaFill.style.width = player.stamina + '%';
    
    renderInventoryGrid();
    if (typeof renderCrafting === 'function') renderCrafting(); 
}

function renderInventoryGrid() {
    const grid = document.getElementById('inventoryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    const items = [
        { id: 'apple', name: 'Manzana', type: 'consumable', heal: 25 },
        { id: 'pear', name: 'Pera', type: 'consumable', heal: 20 },
        { id: 'lemon', name: 'Limón', type: 'consumable', heal: 15 },
        { id: 'orange', name: 'Naranja', type: 'consumable', heal: 25 },
        { id: 'berry', name: 'Baya', type: 'consumable', heal: 20 },
        { id: 'mushroom', name: 'Seta', type: 'consumable', heal: 10 },
        { id: 'meat', name: 'Carne', type: 'consumable', heal: 40 },
        { id: 'egg', name: 'Huevo', type: 'consumable', heal: 15 },
        { id: 'wheat', name: 'Trigo', type: 'consumable', heal: 5 },
        { id: 'cannabis', name: 'Cannabis', type: 'consumable', heal: 15 },
        { id: 'flower_white', name: 'Margarita', type: 'resource' },
        { id: 'flower_purple', name: 'Lavanda', type: 'resource' },
        { id: 'flower_yellow', name: 'Girasol', type: 'resource' },
        { id: 'flower_blue', name: 'Orquidea', type: 'resource' },
        { id: 'flower_red', name: 'Amapola', type: 'resource' },
        { id: 'stick', name: 'Palo', type: 'weapon' },
        { id: 'axe', name: 'Hacha', type: 'weapon' },
        { id: 'pickaxe', name: 'Pico', type: 'weapon' },
        { id: 'torch', name: 'Antorcha', type: 'weapon' },
        { id: 'stoneItem', name: 'Piedra', type: 'resource' },
        { id: 'wood', name: 'Madera', type: 'resource' },
        { id: 'hutItem', name: 'Cabaña', type: 'placeable' },
        { id: 'bicycle', name: 'Bicicleta', type: 'placeable' },
        { id: 'seed_lemon', name: 'Semillas de Limonero', type: 'placeable' },
        { id: 'seed_wheat', name: 'Semillas de Trigo', type: 'placeable' },
        { id: 'seed_cannabis', name: 'Semillas de Cannabis', type: 'placeable' }
    ];

    items.forEach(item => {
        const count = player.inventory[item.id] || 0;
        if (count > 0) {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';
            slot.title = item.name; 

            slot.draggable = true;
            slot.ondragstart = (e) => {
                e.dataTransfer.setData('itemId', item.id);
            };

            if (item.type === 'weapon' && player.equipment && player.equipment.weapon === item.id) {
                slot.classList.add('equipped');
            }

            const img = document.createElement('img');
            img.src = getIcon(item.id);
            slot.appendChild(img);

            const countBadge = document.createElement('div');
            countBadge.className = 'item-count';
            countBadge.innerText = 'x' + count;
            slot.appendChild(countBadge);

            slot.onclick = () => {
                if (item.type === 'consumable') {
                    if (player.health < player.maxHealth) {
                        player.health = Math.min(player.maxHealth, player.health + item.heal);
                        player.inventory[item.id]--;
                        updateUI(); 
                    }
                } else if (item.type === 'weapon') {
                    player.equipment.weapon = (player.equipment.weapon === item.id) ? null : item.id;
                    updateUI();
                }
            };
            
            grid.appendChild(slot);
        }
    });

    const minSlots = 15; 
    const currentSlots = grid.children.length;
    if (currentSlots < minSlots) {
        for(let i=0; i < (minSlots - currentSlots); i++) {
            const emptySlot = document.createElement('div');
            emptySlot.className = 'inventory-slot empty';
            grid.appendChild(emptySlot);
        }
    }
}