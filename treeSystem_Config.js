// planelite lite/treeSystem_Config.js

const TreeConfigs = {
    oak: {
        barkLight: '#5c4033', barkDark: '#2e1b12',
        leafLight: '#3a5f0b', leafDark: '#1d3304',
        heightMult: 2.5, radiusMult: 0.45,
        branchCount: { min: 5, max: 7 }, 
        maxDepth: 2, 
        leafShape: 'realistic', 
        leafSizeMult: 3.5, 
        leafDensity: 5, 
        hasFruits: false, fruitColor: null,
        hasFlowers: false, flowerColor: null,
        hasFallingLeaves: false 
    },
    pine: {
        barkLight: '#4a3018', barkDark: '#2a1408',
        leafLight: '#204018', leafDark: '#0b2005',
        heightMult: 3.5, radiusMult: 0.35,
        branchCount: { min: 7, max: 10 }, 
        maxDepth: 1, 
        leafShape: 'pine_needles',
        leafSizeMult: 2.8, 
        leafDensity: 4,
        hasFruits: false,
        hasFlowers: false,
        hasFallingLeaves: false 
    },
    apple: {
        barkLight: '#5d4037', barkDark: '#3e2723',
        leafLight: '#4c7016', leafDark: '#2b4208',
        heightMult: 2.2, radiusMult: 0.4,
        branchCount: { min: 4, max: 6 },
        maxDepth: 2, 
        leafShape: 'realistic',
        leafSizeMult: 3.2, 
        leafDensity: 5,
        hasFruits: true, fruitColor: '#c0392b', // Rojo
        hasFlowers: true, flowerColor: '#ffffff', 
        hasFallingLeaves: false 
    },
    pear: {
        barkLight: '#6e5a45', barkDark: '#4a3b2b',
        leafLight: '#558b2f', leafDark: '#33691e',
        heightMult: 2.3, radiusMult: 0.4,
        branchCount: { min: 4, max: 6 },
        maxDepth: 2, 
        leafShape: 'realistic',
        leafSizeMult: 3.2, 
        leafDensity: 5,
        hasFruits: true, fruitColor: '#a4de02', // Verde Pera
        hasFlowers: true, flowerColor: '#ffffff',
        hasFallingLeaves: false 
    },
    lemon: {
        barkLight: '#8d6e63', barkDark: '#5d4037',
        leafLight: '#7cb342', leafDark: '#558b2f',
        heightMult: 2.1, radiusMult: 0.35,
        branchCount: { min: 4, max: 6 },
        maxDepth: 2, 
        leafShape: 'realistic',
        leafSizeMult: 3.0, 
        leafDensity: 5,
        hasFruits: true, fruitColor: '#f1c40f', // Amarillo Limón
        hasFlowers: true, flowerColor: '#ffffff',
        hasFallingLeaves: false 
    },
    orange: {
        barkLight: '#795548', barkDark: '#4e342e',
        leafLight: '#43a047', leafDark: '#1b5e20',
        heightMult: 2.2, radiusMult: 0.4,
        branchCount: { min: 4, max: 6 },
        maxDepth: 2, 
        leafShape: 'realistic',
        leafSizeMult: 3.3, 
        leafDensity: 5,
        hasFruits: true, fruitColor: '#e67e22', // Naranja
        hasFlowers: true, flowerColor: '#ffffff',
        hasFallingLeaves: false 
    },
    acacia: {
        barkLight: '#795548', barkDark: '#3e2723',
        leafLight: '#688e26', leafDark: '#3b5412',
        heightMult: 2.0, radiusMult: 0.4,
        branchCount: { min: 4, max: 6 },
        maxDepth: 2, 
        branchPitch: 0.15, 
        leafShape: 'realistic', 
        leafSizeMult: 3.5, 
        leafDensity: 5,
        hasFruits: false,
        hasFlowers: false,
        hasFallingLeaves: false 
    },
    cherry: {
        barkLight: '#5d4037', barkDark: '#3e2723', 
        leafLight: '#ffb7c5', leafDark: '#ff9eb5', 
        heightMult: 2.3, radiusMult: 0.4,
        branchCount: { min: 4, max: 6 },
        maxDepth: 2, 
        leafShape: 'realistic', 
        leafSizeMult: 3.5, 
        leafDensity: 5,
        hasFruits: false, fruitColor: null,
        hasFlowers: true, flowerColor: '#ffb7c5', 
        hasFallingLeaves: true 
    }
};