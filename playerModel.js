// --- ENSAMBLAJE FINAL DEL JUGADOR ---
const playerGroup = new THREE.Group();
playerGroup.scale.set(1.2, 1.2, 1.2);

const torsoPivot = new THREE.Group();
torsoPivot.position.y = 22;
playerGroup.add(torsoPivot);

const pelvis = new THREE.Mesh(new THREE.SphereGeometry(6, 32, 32), pantsMat);
pelvis.position.y = -6;
pelvis.castShadow = true; pelvis.receiveShadow = true;
torsoPivot.add(pelvis);

const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6, 6, 32), shirtMat);
abdomen.position.y = -2;
abdomen.castShadow = true; abdomen.receiveShadow = true;
torsoPivot.add(abdomen);

const chest = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 5.5, 8, 32), shirtMat);
chest.position.y = 5;
chest.castShadow = true; chest.receiveShadow = true;
torsoPivot.add(chest);

const neck = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 3, 4, 32), skinMat);
neck.position.y = 10;
neck.castShadow = true; neck.receiveShadow = true;
torsoPivot.add(neck);

const headGroup = new THREE.Group();
headGroup.position.set(0, 12, 0); 
torsoPivot.add(headGroup);

const faceMesh = new THREE.Mesh(new THREE.CylinderGeometry(6, 5.5, 8, 64), faceMat);
faceMesh.rotation.y = Math.PI;
faceMesh.castShadow = true; faceMesh.receiveShadow = true;
headGroup.add(faceMesh);

const skullTop = new THREE.Mesh(new THREE.SphereGeometry(6, 64, 32, 0, Math.PI*2, 0, Math.PI/2), hairMat);
skullTop.position.y = 4;
skullTop.castShadow = true; skullTop.receiveShadow = true;
headGroup.add(skullTop);

const jawBottom = new THREE.Mesh(new THREE.SphereGeometry(5.5, 64, 32, 0, Math.PI*2, Math.PI/2, Math.PI/2), skinMat);
jawBottom.position.y = -4;
jawBottom.castShadow = true; jawBottom.receiveShadow = true;
headGroup.add(jawBottom);

const armR = createArm(true);
const armL = createArm(false);
torsoPivot.add(armR.upper);
torsoPivot.add(armL.upper);

const legR = createLeg(true);
const legL = createLeg(false);
torsoPivot.add(legR.upper);
torsoPivot.add(legL.upper);

playerGroup.add(bicycleGroup);
scene.add(playerGroup);

const playerBones = {
    upperArmR: armR.upper,
    lowerArmR: armR.lower,
    upperArmL: armL.upper,
    lowerArmL: armL.lower,
    upperLegR: legR.upper,
    lowerLegR: legR.lower,
    upperLegL: legL.upper,
    lowerLegL: legL.lower,
    handR: armR.hand,
    torsoPivot: torsoPivot, 
    bicycle: bicycleGroup,  
    wheelF: wheelF,         
    wheelB: wheelB
};