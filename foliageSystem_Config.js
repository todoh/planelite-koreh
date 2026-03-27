// planelite lite/foliageSystem_Config.js

const FoliageConfigs = {
    bush_normal: {
        leafLight: '#66bb6a', leafDark: '#2e7d32',
        hasBerries: false,
        berryColor: null,
        density: 45
    },
    bush_berry: {
        leafLight: '#43a047', leafDark: '#1b5e20',
        hasBerries: true,
        berryColor: '#e53935', // Rojo baya
        density: 45
    },
    bush_dry: {
        leafLight: '#a1887f', leafDark: '#5d4037',
        hasBerries: false,
        berryColor: null,
        density: 35
    },
    grass_lush: {
        bladeLight: '#81c784', bladeDark: '#388e3c',
        density: 80,
        heightMult: 1.0,
        hasFlowers: false
    },
    grass_dry: {
        bladeLight: '#d4e157', bladeDark: '#9e9d24',
        density: 60,
        heightMult: 0.8,
        hasFlowers: false
    },
    grass_flower: {
        bladeLight: '#aed581', bladeDark: '#2e7d32',
        density: 70,
        heightMult: 0.9,
        hasFlowers: true
    }
};