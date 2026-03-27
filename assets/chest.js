// PLANELITE - KOREH/assets/chest.js

const getChestSVG = (wood1, wood2, wood3, woodLid1, woodLid2, metal1, metal2, metal3) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
        <linearGradient id="wood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${wood1}"/>
            <stop offset="50%" stop-color="${wood2}"/>
            <stop offset="100%" stop-color="${wood3}"/>
        </linearGradient>
        <linearGradient id="woodLid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${woodLid1}"/>
            <stop offset="100%" stop-color="${woodLid2}"/>
        </linearGradient>
        <linearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${metal1}"/>
            <stop offset="50%" stop-color="${metal2}"/>
            <stop offset="100%" stop-color="${metal3}"/>
        </linearGradient>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F1C40F"/>
            <stop offset="50%" stop-color="#D4AC0D"/>
            <stop offset="100%" stop-color="#9A7D0A"/>
        </linearGradient>
        <filter id="shadow">
            <feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity="0.5"/>
        </filter>
        <filter id="glow">
            <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#ffffff" flood-opacity="0.3"/>
        </filter>
    </defs>
    <ellipse cx="50" cy="90" rx="45" ry="10" fill="rgba(0,0,0,0.4)"/>

    <path d="M 15 50 L 85 50 L 85 85 Q 85 90 80 90 L 20 90 Q 15 90 15 85 Z" fill="url(#wood)" filter="url(#shadow)"/>

    <line x1="15" y1="60" x2="85" y2="60" stroke="#3A2312" stroke-width="1.5"/>
    <line x1="15" y1="70" x2="85" y2="70" stroke="#3A2312" stroke-width="1.5"/>
    <line x1="15" y1="80" x2="85" y2="80" stroke="#3A2312" stroke-width="1.5"/>

    <rect x="20" y="50" width="8" height="40" fill="url(#metal)"/>
    <rect x="72" y="50" width="8" height="40" fill="url(#metal)"/>
    
    <circle cx="24" cy="55" r="1.5" fill="#2C3E50"/>
    <circle cx="24" cy="65" r="1.5" fill="#2C3E50"/>
    <circle cx="24" cy="75" r="1.5" fill="#2C3E50"/>
    <circle cx="24" cy="85" r="1.5" fill="#2C3E50"/>
    
    <circle cx="76" cy="55" r="1.5" fill="#2C3E50"/>
    <circle cx="76" cy="65" r="1.5" fill="#2C3E50"/>
    <circle cx="76" cy="75" r="1.5" fill="#2C3E50"/>
    <circle cx="76" cy="85" r="1.5" fill="#2C3E50"/>

    <path d="M 12 50 C 12 25 88 25 88 50 Z" fill="url(#woodLid)" filter="url(#shadow)"/>

    <path d="M 14 40 Q 50 35 86 40" stroke="#4A2E1B" stroke-width="1.5" fill="none"/>
    <path d="M 18 30 Q 50 20 82 30" stroke="#4A2E1B" stroke-width="1.5" fill="none"/>

    <path d="M 20 50 C 20 30 28 30 28 50 Z" fill="url(#metal)"/>
    <path d="M 72 50 C 72 30 80 30 80 50 Z" fill="url(#metal)"/>
    
    <rect x="12" y="48" width="76" height="4" fill="url(#metal)"/>

    <circle cx="24" cy="45" r="1.5" fill="#2C3E50"/>
    <circle cx="24" cy="35" r="1.5" fill="#2C3E50"/>
    <circle cx="76" cy="45" r="1.5" fill="#2C3E50"/>
    <circle cx="76" cy="35" r="1.5" fill="#2C3E50"/>

    <rect x="42" y="42" width="16" height="20" rx="3" fill="url(#gold)" filter="url(#shadow)"/>
    <circle cx="50" cy="48" r="3" fill="#111111"/>
    <path d="M 48 50 L 52 50 L 51 55 L 49 55 Z" fill="#111111"/>

    <path d="M 12 48 L 88 48" stroke="rgba(255,255,255,0.4)" stroke-width="1" fill="none"/>
    <path d="M 42 42 L 58 42" stroke="rgba(255,255,255,0.6)" stroke-width="1" fill="none"/>
    <path d="M 20 50 C 20 30 24 30 24 50 Z" fill="rgba(255,255,255,0.15)"/>
    <path d="M 72 50 C 72 30 76 30 76 50 Z" fill="rgba(255,255,255,0.15)"/>
</svg>
`;

if (!Assets.chest) {
    Assets.chest = new Image();
    Assets.chest.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(getChestSVG('#8B5A2B', '#6B4226', '#4A2E1B', '#A06A38', '#7A4B27', '#BDC3C7', '#7F8C8D', '#2C3E50'));
}
if (!Assets.megaChest) {
    Assets.megaChest = new Image();
    Assets.megaChest.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(getChestSVG('#6B1E1B', '#4A1211', '#2D0A0A', '#8C2A26', '#5E1A18', '#F1C40F', '#D4AC0D', '#9A7D0A'));
}
if (!Assets.starterChest) {
    Assets.starterChest = new Image();
    Assets.starterChest.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(getChestSVG('#1B4F72', '#154360', '#1A5276', '#21618C', '#1A5276', '#00FFFF', '#00CED1', '#008B8B'));
}

const chestWoodMat = new THREE.MeshLambertMaterial({ color: 0x8b5a2b });
const chestMetalMat = new THREE.MeshLambertMaterial({ color: 0x95a5a6 });

class Chest {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.type = 'chest';
        this.solid = true; 
        this.collectable = false;
        this.active = true;
        this.isOpen = false;
        this.openAnimProgress = 0;

        this.mesh = new THREE.Group();
        let w = size;
        let h = size * 0.7;
        let d = size * 0.7;

        const baseGeo = new THREE.BoxGeometry(w, h, d);
        const base = new THREE.Mesh(baseGeo, chestWoodMat);
        base.position.y = h / 2;
        base.castShadow = true;
        base.receiveShadow = true;
        this.mesh.add(base);

        const bandGeo = new THREE.BoxGeometry(w * 1.05, h * 0.15, d * 1.05);
        const band1 = new THREE.Mesh(bandGeo, chestMetalMat);
        band1.position.y = h * 0.8;
        this.mesh.add(band1);

        this.lidGroup = new THREE.Group();
        this.lidGroup.position.set(0, h, -d / 2); 
        
        const lidGeo = new THREE.BoxGeometry(w, h * 0.4, d);
        const lid = new THREE.Mesh(lidGeo, chestWoodMat);
        lid.position.set(0, (h * 0.4) / 2, d / 2); 
        lid.castShadow = true;
        this.lidGroup.add(lid);

        const lockGeo = new THREE.BoxGeometry(w * 0.2, h * 0.4, d * 0.1);
        const lock = new THREE.Mesh(lockGeo, chestMetalMat);
        lock.position.set(0, 0, d + (d * 0.05));
        this.lidGroup.add(lock);

        this.mesh.add(this.lidGroup);

        this.mesh.position.set(x, 0, y);
        
        let terr = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { elevation: 0 };
        this.mesh.position.y = terr.elevation;
        
        this.mesh.rotation.y = Math.PI / 4;

        scene.add(this.mesh);
    }

    update() {
        if (!this.active) return;

        if (this.isOpen) {
            if (this.openAnimProgress < 1) {
                this.openAnimProgress += 0.04;
                this.lidGroup.rotation.x = -this.openAnimProgress * (Math.PI * 0.6);
            }
        }
    }

    draw(ctx) {
        if (!this.active) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);

        let img = Assets.chest;
        if (this.type === 'megaChest' && Assets.megaChest) img = Assets.megaChest;
        if (this.type === 'starterChest' && Assets.starterChest) img = Assets.starterChest;
        
        if (this.isOpen) {
            ctx.globalAlpha = 0.6;
        }

        if (img && img.complete) {
            ctx.drawImage(img, -this.size / 2, -this.size * 0.85, this.size, this.size);
        } else {
            ctx.fillStyle = '#8b5a2b';
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size*0.7);
        }
        ctx.restore();
    }

    interact() {
        if (!this.isOpen) {
            this.isOpen = true;
            this.giveLoot();
            if (typeof broadcastChestUpdate === 'function') {
                broadcastChestUpdate(worldEntities.indexOf(this), this);
            }
        }
    }

    giveLoot() {
        const lootAmount = 100;
        const itemsToGive = ['berry', 'mushroom', 'stick', 'stoneItem', 'wood', 'axe', 'pickaxe'];
        
        let delay = 0;
        
        itemsToGive.forEach(item => {
            if (player.inventory[item] !== undefined) {
                player.inventory[item] += lootAmount;
            } else {
                player.inventory[item] = lootAmount;
            }
            
            setTimeout(() => {
                if (typeof showLootNotification === 'function') {
                    showLootNotification(item, lootAmount);
                }
            }, delay);
            
            delay += 250; 
        });

        if (typeof updateUI === 'function') updateUI();
    }
}

class MegaChest extends Chest {
    constructor(x, y, size) {
        super(x, y, size * 1.6); 
        this.type = 'megaChest';
        this.inventory = { berry: 0, mushroom: 0, stick: 0, stoneItem: 0, wood: 0, meat: 0 };
        
        const goldMat = new THREE.MeshLambertMaterial({ color: 0xf1c40f });
        if (this.mesh.children[1]) {
            this.mesh.children[1].material = goldMat; 
        }
        if (this.lidGroup && this.lidGroup.children[1]) {
            this.lidGroup.children[1].material = goldMat;
        }
    }

    update() {
        if (!this.active) return;

        const dist = Math.hypot(player.x - this.x, player.y - this.y);
        const playerNear = dist < (player.size / 2 + this.size + 30);

        if (!playerNear && this.isOpen) {
            this.isOpen = false;
            if (typeof broadcastChestUpdate === 'function') {
                broadcastChestUpdate(worldEntities.indexOf(this), this);
            }
        }

        if (this.isOpen) {
            if (this.openAnimProgress < 1) {
                this.openAnimProgress += 0.05;
                if (this.openAnimProgress > 1) this.openAnimProgress = 1;
            }
        } else {
            if (this.openAnimProgress > 0) {
                this.openAnimProgress -= 0.05;
                if (this.openAnimProgress < 0) this.openAnimProgress = 0;
            }
        }
        
        this.lidGroup.rotation.x = -this.openAnimProgress * (Math.PI * 0.6);
    }

    interact() {
        if (!this.isOpen) {
            this.isOpen = true;
        }
        this.giveAccumulatedLoot();
        if (typeof broadcastChestUpdate === 'function') {
            broadcastChestUpdate(worldEntities.indexOf(this), this);
        }
    }

    giveAccumulatedLoot() {
        let itemsToGive = [];
        for (let item in this.inventory) {
            if (this.inventory[item] > 0) {
                itemsToGive.push({ item: item, amount: this.inventory[item] });
                this.inventory[item] = 0; 
            }
        }

        if (itemsToGive.length === 0) return;

        let delay = 0;
        itemsToGive.forEach(loot => {
            if (player.inventory[loot.item] !== undefined) {
                player.inventory[loot.item] += loot.amount;
            } else {
                player.inventory[loot.item] = loot.amount;
            }

            setTimeout(() => {
                if (typeof showLootNotification === 'function') {
                    showLootNotification(loot.item, loot.amount);
                }
            }, delay);
            
            delay += 250;
        });

        if (typeof updateUI === 'function') updateUI();
    }
}

class StarterChest extends Chest {
    constructor(x, y, size) {
        super(x, y, size); 
        this.type = 'starterChest';
        
        const diamondMat = new THREE.MeshLambertMaterial({ color: 0x00ffff });
        if (this.mesh.children[1]) {
            this.mesh.children[1].material = diamondMat; 
        }
        if (this.lidGroup && this.lidGroup.children[1]) {
            this.lidGroup.children[1].material = diamondMat;
        }
    }

    giveLoot() {
        const lootAmount = 100;
        const itemsToGive = [
            'apple', 'pear', 'lemon', 'orange', 'berry', 'mushroom', 'meat', 
            'flower_white', 'flower_purple', 'flower_yellow', 'flower_blue', 'flower_red', 
            'stick', 'axe', 'pickaxe', 'torch', 'stoneItem', 'wood', 'hutItem', 'bicycle',
            'seed_apple', 'seed_pear', 'seed_lemon', 'seed_orange', 'seed_wheat', 'wheat', 'seed_cannabis', 'cannabis'
        ];
        
        let delay = 0;
        
        itemsToGive.forEach(item => {
            if (player.inventory[item] !== undefined) {
                player.inventory[item] += lootAmount;
            } else {
                player.inventory[item] = lootAmount;
            }
            
            setTimeout(() => {
                if (typeof showLootNotification === 'function') {
                    showLootNotification(item, lootAmount);
                }
            }, delay);
            
            delay += 100; 
        });

        if (typeof updateUI === 'function') updateUI();
    }
}