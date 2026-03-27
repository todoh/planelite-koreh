/**
 * Archivo: PLANELITE - KOREH/world.js
 */

function generateNewWorld() {
    worldEntities.length = 0;
    
    if (typeof terrainCache !== 'undefined') {
        terrainCache.clear();
    }
    
    if (typeof r !== 'undefined') {
        r.length = 0;
        for (let i = 0; i < 256; i++) {
            r.push(Math.random());
        }
    }
    
    player.x = 0;
    player.y = 0;
    player.health = 100;

    // --- ZONA INICIAL (ALDEA DE SPAWN) ---
    if (typeof StarterChest !== 'undefined') worldEntities.push(new StarterChest(0, 50, 40));
    if (typeof MegaChest !== 'undefined') worldEntities.push(new MegaChest(0, -120, 40));
    
    if (typeof NPC !== 'undefined') {
        worldEntities.push(new NPC(-80, -80, 'axe'));
        worldEntities.push(new NPC(80, -80, 'pickaxe'));
        worldEntities.push(new NPC(0, -180, null));
    }
    
    if (typeof Samurai !== 'undefined') {
        worldEntities.push(new Samurai(-120, -40));
    }
    
    if (typeof Hut !== 'undefined') {
        worldEntities.push(new Hut(-150, -120, 60));
        worldEntities.push(new Hut(150, -120, 60));
    }

    if (typeof Bandera !== 'undefined') {
        worldEntities.push(new Bandera(60, -40, 50));
    }

    // --- POBLAR EL MUNDO BASADO EN BIOMAS ---
    for(let i = 0; i < 4000; i++) {
        let x = (Math.random() - 0.5) * 19000;
        let y = (Math.random() - 0.5) * 19000;
        
        if(Math.hypot(x, y) < 250) continue; 

        let data = typeof getTerrainData === 'function' ? getTerrainData(x, y) : { biome: { name: 'Llanura'} };
        let biomeName = data.biome.name;
        let rand = Math.random();
        
        // --- DESIERTO ---
        if (biomeName === 'Desierto') {
            if (rand < 0.30 && typeof Cactus !== 'undefined') worldEntities.push(new Cactus(x, y, 60));
            else if (rand < 0.35 && typeof Bush !== 'undefined') worldEntities.push(new Bush(x, y, 40, 'bush_dry'));
            else if (rand < 0.40 && typeof GrassPatch !== 'undefined') worldEntities.push(new GrassPatch(x, y, 60, 'grass_dry'));
            else if (rand < 0.65 && typeof Stone !== 'undefined') worldEntities.push(new Stone(x, y, 10));
            else if (rand < 0.70 && typeof Rabbit !== 'undefined') worldEntities.push(new Rabbit(x, y, 20));
            else if (rand < 0.75 && typeof RattleSnake !== 'undefined') worldEntities.push(new RattleSnake(x, y, 15));
            else if (rand < 0.82 && typeof Camel !== 'undefined') worldEntities.push(new Camel(x, y, 45));
        }
        // --- BOSQUE JAPONÉS ---
        else if (biomeName === 'Bosque Japones') {
            if (rand < 0.30 && typeof CherryTree !== 'undefined') worldEntities.push(new CherryTree(x, y, 100));
            else if (rand < 0.45 && typeof Bamboo !== 'undefined') worldEntities.push(new Bamboo(x, y, 40));
            else if (rand < 0.50 && typeof Bush !== 'undefined') worldEntities.push(new Bush(x, y, 50, 'bush_normal'));
            else if (rand < 0.55 && typeof GrassPatch !== 'undefined') worldEntities.push(new GrassPatch(x, y, 70, 'grass_flower'));
            else if (rand < 0.60 && typeof Panda !== 'undefined') worldEntities.push(new Panda(x, y, 30));
            else if (rand < 0.63 && typeof Torii !== 'undefined') worldEntities.push(new Torii(x, y, 80));
            else if (rand < 0.65 && typeof Temple !== 'undefined') worldEntities.push(new Temple(x, y, 100));
            else if (rand < 0.67 && typeof Dojo !== 'undefined') worldEntities.push(new Dojo(x, y, 100));
            else if (rand < 0.71 && typeof PavoReal !== 'undefined') worldEntities.push(new PavoReal(x, y, 25));
            else if (rand < 0.73 && typeof Camaleon !== 'undefined') worldEntities.push(new Camaleon(x, y, 20));
            else if (rand < 0.75 && typeof Koala !== 'undefined') worldEntities.push(new Koala(x, y, 25));
            else if (rand < 0.80 && typeof Flower !== 'undefined') worldEntities.push(new Flower(x, y, 'purple'));
        }
        // --- MONTE ---
        else if (biomeName === 'Monte') {
            if (rand < 0.40 && typeof Rock !== 'undefined') worldEntities.push(new Rock(x, y, 50));
            else if (rand < 0.45 && typeof Bush !== 'undefined') worldEntities.push(new Bush(x, y, 45, 'bush_dry'));
            else if (rand < 0.50 && typeof GrassPatch !== 'undefined') worldEntities.push(new GrassPatch(x, y, 60, 'grass_dry'));
            else if (rand < 0.65 && typeof Stone !== 'undefined') worldEntities.push(new Stone(x, y, 10));
            else if (rand < 0.68 && typeof PavoReal !== 'undefined') worldEntities.push(new PavoReal(x, y, 25));
            else if (rand < 0.71 && typeof Cabra !== 'undefined') worldEntities.push(new Cabra(x, y, 35));
            else if (rand < 0.76 && typeof CaveEntrance !== 'undefined') worldEntities.push(new CaveEntrance(x, y));
        }
        // --- TUNDRA ---
        else if (biomeName === 'Tundra') {
            if (rand < 0.20 && typeof PineTree !== 'undefined') worldEntities.push(new PineTree(x, y, 100));
            else if (rand < 0.25 && typeof Bush !== 'undefined') worldEntities.push(new Bush(x, y, 45, 'bush_dry'));
            else if (rand < 0.45 && typeof Rock !== 'undefined') worldEntities.push(new Rock(x, y, 40));
            else if (rand < 0.65 && typeof Stone !== 'undefined') worldEntities.push(new Stone(x, y, 10));
        }
        // --- LLANURA / BOSQUE MEDITERRANEO / PANTANO ---
        else { 
            if (rand < 0.10 && typeof Tree !== 'undefined') worldEntities.push(new Tree(x, y, 100, 'oak'));
            else if (rand < 0.15 && typeof PineTree !== 'undefined') worldEntities.push(new PineTree(x, y, 100));
            else if (rand < 0.20 && typeof Tree !== 'undefined') worldEntities.push(new Tree(x, y, 100, 'apple'));
            else if (rand < 0.23 && typeof Tree !== 'undefined') worldEntities.push(new Tree(x, y, 100, 'pear'));
            else if (rand < 0.26 && typeof Bush !== 'undefined') worldEntities.push(new Bush(x, y, 50, 'bush_normal'));
            else if (rand < 0.28 && typeof Bush !== 'undefined') worldEntities.push(new Bush(x, y, 50, 'bush_berry'));
            else if (rand < 0.34 && typeof GrassPatch !== 'undefined') worldEntities.push(new GrassPatch(x, y, 70, 'grass_lush'));
            else if (rand < 0.36 && typeof GrassPatch !== 'undefined') worldEntities.push(new GrassPatch(x, y, 70, 'grass_flower'));
            else if (rand < 0.39 && typeof Rock !== 'undefined') worldEntities.push(new Rock(x, y, 40));
            else if (rand < 0.43 && typeof Flower !== 'undefined') {
                const variants = ['white', 'purple', 'yellow', 'blue', 'red'];
                const v = variants[Math.floor(Math.random() * variants.length)];
                worldEntities.push(new Flower(x, y, v));
            }
            else if (rand < 0.47 && typeof Cerdo !== 'undefined') worldEntities.push(new Cerdo(x, y, 25));
            else if (rand < 0.51 && typeof Vaca !== 'undefined') worldEntities.push(new Vaca(x, y, 40));
            else if (rand < 0.55 && typeof Zebra !== 'undefined') worldEntities.push(new Zebra(x, y, 35));
            else if (rand < 0.59 && typeof Berry !== 'undefined') worldEntities.push(new Berry(x, y, 15));
            else if (rand < 0.61 && typeof Cannabis !== 'undefined') worldEntities.push(new Cannabis(x, y, 15));
            else if (rand < 0.63 && typeof Stick !== 'undefined') worldEntities.push(new Stick(x, y, 12));
            else if (rand < 0.68 && typeof Stone !== 'undefined') worldEntities.push(new Stone(x, y, 10));
            else if (rand < 0.73 && typeof Mushroom !== 'undefined') worldEntities.push(new Mushroom(x, y, 12));
            else if (rand < 0.78 && typeof Rabbit !== 'undefined') worldEntities.push(new Rabbit(x, y, 20));
            else if (rand < 0.81 && typeof Deer !== 'undefined') worldEntities.push(new Deer(x, y, 35));
            else if (rand < 0.83 && typeof PavoReal !== 'undefined') worldEntities.push(new PavoReal(x, y, 25));
            else if (rand < 0.84 && typeof Gallo !== 'undefined') worldEntities.push(new Gallo(x, y, 18));
            else if (rand < 0.87 && typeof Gallina !== 'undefined') worldEntities.push(new Gallina(x, y, 20));
            else if (rand < 0.89 && typeof Pollo !== 'undefined') worldEntities.push(new Pollo(x, y, 19));
            else if (rand < 0.91 && typeof NPC !== 'undefined') worldEntities.push(new NPC(x, y, null));
            else if (rand < 0.93 && typeof BrownSnake !== 'undefined') worldEntities.push(new BrownSnake(x, y, 15));
        }
    }
}