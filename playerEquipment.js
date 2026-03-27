const weaponMat = new THREE.MeshLambertMaterial({ color: 0x78909c });
const weaponWoodMat = new THREE.MeshLambertMaterial({ color: 0x8d6e63 });

const weapons = {};

// Palo
const stickModel = new THREE.Mesh(new THREE.BoxGeometry(2, 20, 2), weaponWoodMat);
stickModel.scale.set(1.3, 1.3, 1.3);
stickModel.position.set(0, 8, 2); // Subido en Y para que el agarre quede en la base del palo
stickModel.rotation.x = -Math.PI / 8; // Ligeramente inclinado hacia adelante
stickModel.rotation.z = Math.PI / 4;  // 45 grados hacia la izquierda
weapons.stick = stickModel;
playerBones.handR.add(stickModel);

// Hacha
const axeGroup = new THREE.Group();
const axeHandle = new THREE.Mesh(new THREE.BoxGeometry(2, 20, 2), weaponWoodMat);
const axeHead = new THREE.Mesh(new THREE.BoxGeometry(2, 8, 6), weaponMat);
axeHead.position.set(0, 8, 3);
axeGroup.add(axeHandle);
axeGroup.add(axeHead);
axeGroup.scale.set(1.3, 1.3, 1.3);
axeGroup.position.set(0, 8, 2);
axeGroup.rotation.x = -Math.PI / 8; // Ligeramente inclinado hacia adelante
axeGroup.rotation.z = Math.PI / 4;  // 45 grados hacia la izquierda
weapons.axe = axeGroup;
playerBones.handR.add(axeGroup);

// Pico
const pickGroup = new THREE.Group();
const pickHandle = new THREE.Mesh(new THREE.BoxGeometry(2, 20, 2), weaponWoodMat);
const pickHead = new THREE.Mesh(new THREE.BoxGeometry(2, 4, 14), weaponMat);
pickHead.position.set(0, 8, 0);
pickGroup.add(pickHandle);
pickGroup.add(pickHead);
pickGroup.scale.set(1.3, 1.3, 1.3);
pickGroup.position.set(0, 8, 2);
pickGroup.rotation.x = -Math.PI / 8; // Ligeramente inclinado hacia adelante
pickGroup.rotation.z = Math.PI / 4;  // 45 grados hacia la izquierda
weapons.pickaxe = pickGroup;
playerBones.handR.add(pickGroup);

// Antorcha
const torchGroup = new THREE.Group();
const torchHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 12, 6), weaponWoodMat);
torchHandle.position.set(0, 2, 0);

// Llama (Material básico para que "brille" en la oscuridad)
const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8800, transparent: true, opacity: 0.9 });
const flameGeo = new THREE.ConeGeometry(2, 6, 8);
const flame = new THREE.Mesh(flameGeo, flameMat);
flame.position.set(0, 9, 0);

// --- LUZ DINÁMICA DE LA ANTORCHA MEJORADA ---
// Aumentamos el rango a 1500 y ajustamos el decaimiento a 1.5 para una luz más expansiva
const torchLight = new THREE.PointLight(0xffaa00, 0, 1500, 1.5); 
torchLight.position.set(0, 10, 0);
torchLight.castShadow = true; 

// Desenfoque extremo de la sombra de la antorcha para evitar cortes rectos
torchLight.shadow.mapSize.width = 1024;
torchLight.shadow.mapSize.height = 1024;
torchLight.shadow.radius = 12; 
torchLight.shadow.bias = -0.001;

torchGroup.add(torchHandle);
torchGroup.add(flame);
torchGroup.add(torchLight);

torchGroup.scale.set(1.5, 1.5, 1.5);
torchGroup.position.set(0, 4, 2); // Y es menor porque el mango de la antorcha es más corto
torchGroup.rotation.x = -Math.PI / 8; // Ligeramente inclinado hacia adelante
torchGroup.rotation.z = Math.PI / 4;  // 45 grados hacia la izquierda

weapons.torch = torchGroup;
weapons.torch.flame = flame; // Guardamos referencia para animarla
weapons.torch.light = torchLight; // Guardamos referencia para parpadearla
playerBones.handR.add(torchGroup);

// --- POSICIÓN DEL BRAZO ---
// Levantamos el brazo derecho hacia adelante para simular la pose de empuñar
playerBones.upperArmR.rotation.x = -Math.PI / 2.5;