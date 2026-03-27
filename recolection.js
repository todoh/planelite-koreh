// planelite lite/recolection.js

function showLootNotification(itemType, amount) {
    const area = document.getElementById('notificationArea');
    if (!area) return;

    const notif = document.createElement('div');
    notif.className = 'loot-notification';
    
    const img = document.createElement('img');
    img.src = get3DIcon(itemType);
    
    const itemNames = {
        'berry': 'Bayas', 'mushroom': 'Setas', 'stick': 'Palos', 'meat': 'Carne', 'egg': 'Huevos',
        'stoneItem': 'Piedras', 'wood': 'Madera', 'axe': 'Hachas', 'pickaxe': 'Picos', 'hutItem': 'Cabañas', 'torch': 'Antorchas',
        'apple': 'Manzanas', 'pear': 'Peras', 'lemon': 'Limones', 'orange': 'Naranjas',
        'seed_apple': 'Semillas de Manzano', 'seed_pear': 'Semillas de Peral', 
        'seed_lemon': 'Semillas de Limonero', 'seed_orange': 'Semillas de Naranjo',
        'seed_wheat': 'Semillas de Trigo', 'wheat': 'Trigo', 
        'cannabis': 'Cannabis', 'seed_cannabis': 'Semillas de Cannabis'
    };
    
    const text = document.createElement('span');
    text.innerText = `+${amount} ${itemNames[itemType] || itemType}`;
    
    notif.appendChild(img);
    notif.appendChild(text);
    area.appendChild(notif);

    setTimeout(() => {
        if (notif.parentNode) {
            notif.parentNode.removeChild(notif);
        }
    }, 4000);
}