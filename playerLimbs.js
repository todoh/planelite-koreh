// --- GENERADOR DE EXTREMIDADES DEL JUGADOR ---
function createArm(isRight) {
    const sign = isRight ? 1 : -1;
    const upperArmGroup = new THREE.Group();
    upperArmGroup.position.set(9 * sign, 6, 0);
    
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(3.5, 32, 32), shirtMat);
    shoulder.castShadow = true; shoulder.receiveShadow = true;
    upperArmGroup.add(shoulder);

    const bicep = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.5, 9, 32), skinMat);
    bicep.position.y = -4.5;
    bicep.castShadow = true; bicep.receiveShadow = true;
    upperArmGroup.add(bicep);

    const lowerArmGroup = new THREE.Group();
    lowerArmGroup.position.set(0, -9, 0);
    upperArmGroup.add(lowerArmGroup);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(2.5, 32, 32), skinMat);
    elbow.castShadow = true; elbow.receiveShadow = true;
    lowerArmGroup.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 1.8, 9, 32), skinMat);
    forearm.position.y = -4.5;
    forearm.castShadow = true; forearm.receiveShadow = true;
    lowerArmGroup.add(forearm);

    const handGroup = new THREE.Group();
    handGroup.position.set(0, -9, 0);
    lowerArmGroup.add(handGroup);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(2.2, 32, 32), skinMat);
    hand.castShadow = true; hand.receiveShadow = true;
    handGroup.add(hand);

    return { upper: upperArmGroup, lower: lowerArmGroup, hand: handGroup };
}

function createLeg(isRight) {
    const sign = isRight ? 1 : -1;
    const upperLegGroup = new THREE.Group();
    upperLegGroup.position.set(4 * sign, -8, 0);

    const hip = new THREE.Mesh(new THREE.SphereGeometry(3.8, 32, 32), pantsMat);
    hip.castShadow = true; hip.receiveShadow = true;
    upperLegGroup.add(hip);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3, 11, 32), pantsMat);
    thigh.position.y = -5.5;
    thigh.castShadow = true; thigh.receiveShadow = true;
    upperLegGroup.add(thigh);

    const lowerLegGroup = new THREE.Group();
    lowerLegGroup.position.set(0, -11, 0);
    upperLegGroup.add(lowerLegGroup);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(3, 32, 32), skinMat);
    knee.castShadow = true; knee.receiveShadow = true;
    lowerLegGroup.add(knee);

    const calf = new THREE.Mesh(new THREE.CylinderGeometry(3, 2.2, 11, 32), skinMat);
    calf.position.y = -5.5;
    calf.castShadow = true; calf.receiveShadow = true;
    lowerLegGroup.add(calf);

    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -11.5, 1.5);

    const heel = new THREE.Mesh(new THREE.SphereGeometry(2.5, 32, 32), shoesMat);
    heel.position.set(0, 0, -1.5);
    heel.castShadow = true; heel.receiveShadow = true;
    shoeGroup.add(heel);

    const toe = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 6, 32), shoesMat);
    toe.rotation.x = Math.PI / 2;
    toe.position.set(0, 0, 1.5);
    toe.castShadow = true; toe.receiveShadow = true;
    shoeGroup.add(toe);
    
    lowerLegGroup.add(shoeGroup);

    return { upper: upperLegGroup, lower: lowerLegGroup };
}