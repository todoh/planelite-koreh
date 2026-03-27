// planelite lite/player.js

const player = {
    x: 0,
    y: 0,
    size: 40,
    baseSpeed: 5, 
    speed: 5,
    facing: 'down',
    facingRight: true, 
    inventory: {
        berry: 0, stick: 0, stoneItem: 0, mushroom: 0, wood: 0, axe: 0, pickaxe: 0, 
        hutItem: 0, bicycle: 0, torch: 0, meat: 0, apple: 0, wheat: 0, seed_wheat: 0,
        cannabis: 0, seed_cannabis: 0
    },
    equipment: { weapon: null },
    health: 100, maxHealth: 100,
    stamina: 100, maxStamina: 100, 
    isSprinting: false, 
    isMoving: false,
    isMounted: false,
    
    attackTimer: 0,
    attackAnim: 0, 
    moveTimer: 0,
    blinkTimer: 100,
    leanAngle: 0,
    particles: [],

    update: function() {
        if (typeof updatePlayer === 'function') {
            updatePlayer(this);
        }
    },

    draw: function(ctx) {
        if (typeof drawPlayer === 'function') {
            drawPlayer(this, ctx);
        }
    }
};