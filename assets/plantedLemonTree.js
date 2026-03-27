// planelite lite/assets/plantedLemonTree.js

class PlantedLemonTree {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.type = 'tree'; 
        this.isHarvestable = false;
        this.active = true;
        
        // Propiedades de colisión (El doble de grande)
        this.solid = true;
        this.size = 80; // Antes era 40
        
        // Obtenemos la elevación del terreno
        this.z = typeof getTerrainData === 'function' ? getTerrainData(x, y).elevation : 0;
        
        // Grupo principal para ThreeJS (Primera Persona)
        this.sprite3D = new THREE.Group();
        this.sprite3D.position.set(this.x, this.z, -this.y); 
        
        this.stage = 0; 
        this.age = 0;
        // Tiempos de crecimiento
        this.growthTimes = [20, 45, 70]; 
        
        // Iniciamos
        this.buildRealisticSprout();
        
        if (typeof scene !== 'undefined') {
            scene.add(this.sprite3D);
        }
    }
    
    // --- ETAPA 0: Brote Detallado ---
    buildRealisticSprout() {
        this.clearMesh();
        
        const stemPoints = [];
        for ( let i = 0; i <= 10; i ++ ) {
            // Tallo con curva suave
            stemPoints.push( new THREE.Vector2( Math.sin( i * 0.15 ) * 0.3 + 0.1, i * 0.4 ) );
        }
        const stemGeo = new THREE.LatheGeometry( stemPoints, 12 );
        const stemMat = new THREE.MeshStandardMaterial({ color: 0x558b2f, roughness: 0.7 }); 
        const stem = new THREE.Mesh(stemGeo, stemMat);
        this.sprite3D.add(stem);
        
        // Hoja más detallada
        const leafShape = new THREE.Shape();
        leafShape.moveTo( 0, 0 );
        leafShape.bezierCurveTo( 1.5, 1, 2.5, 3, 0, 5 );
        leafShape.bezierCurveTo( -2.5, 3, -1.5, 1, 0, 0 );
        
        const leafGeo = new THREE.ShapeGeometry( leafShape );
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x4caf50, roughness: 0.6, side: THREE.DoubleSide }); 
        const lightLeafMat = new THREE.MeshStandardMaterial({ color: 0x66bb6a, roughness: 0.6, side: THREE.DoubleSide });
        
        // 4 hojas en lugar de 2, con distintos ángulos y tamaños
        const leavesData = [
            { pos: [0.3, 2.4, 0], rot: [Math.PI/3, Math.PI/4, 0], scale: 0.8, mat: leafMat },
            { pos: [-0.3, 2.8, 0], rot: [Math.PI/3, -Math.PI/4, 0], scale: 0.7, mat: leafMat },
            { pos: [0, 1.8, 0.3], rot: [Math.PI/3, 0, 0], scale: 0.6, mat: lightLeafMat },
            { pos: [0, 3.2, -0.2], rot: [Math.PI/4, Math.PI, 0], scale: 0.9, mat: lightLeafMat }
        ];

        leavesData.forEach(data => {
            const leaf = new THREE.Mesh(leafGeo, data.mat);
            leaf.position.set(...data.pos);
            leaf.rotation.set(...data.rot);
            leaf.scale.set(data.scale, data.scale, data.scale);
            this.sprite3D.add(leaf);
        });
    }
    
    // --- ETAPA 1: Árbol Joven ---
    buildRealisticSmallTree() {
        this.clearMesh();
        
        // Tronco con base más ancha
        const trunkGeo = new THREE.CylinderGeometry(0.4, 1.2, 14, 12, 4, false);
        const positions = trunkGeo.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            // Curvatura e irregularidad
            positions.setX(i, positions.getX(i) + (Math.sin(positions.getY(i) * 0.5) * 0.3) + (Math.random() - 0.5) * 0.2);
            positions.setZ(i, positions.getZ(i) + (Math.cos(positions.getY(i) * 0.5) * 0.3) + (Math.random() - 0.5) * 0.2);
        }
        positions.needsUpdate = true;
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4037, roughness: 0.9 }); 
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 7;
        this.sprite3D.add(trunk);
        
        // Copa de hojas con variaciones
        const leavesGeo1 = new THREE.DodecahedronGeometry(5, 1);
        const leavesGeo2 = new THREE.DodecahedronGeometry(4, 1);
        const leavesMat = new THREE.MeshStandardMaterial({ color: 0x388e3c, roughness: 0.8 }); 
        const darkLeavesMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.8 }); 
        
        const mainLeaves = new THREE.Mesh(leavesGeo1, leavesMat);
        mainLeaves.position.y = 15;
        mainLeaves.scale.set(1.2, 1.4, 1.2); 
        this.sprite3D.add(mainLeaves);

        const sideLeaves = new THREE.Mesh(leavesGeo2, darkLeavesMat);
        sideLeaves.position.set(2, 12, -2);
        this.sprite3D.add(sideLeaves);
    }
    
    // --- ETAPA 2: Árbol Adulto Muy Detallado ---
    buildRealisticAdultTree() {
        this.clearMesh();
        
        // Tronco muy robusto, base ancha estilo limonero viejo
        const trunkGeo = new THREE.CylinderGeometry(1.5, 3.5, 22, 16, 6, false);
        const positions = trunkGeo.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            let yBase = (positions.getY(i) + 11) / 22; // 0 a 1
            let deform = (1 - yBase) * 0.8; // Más deforme en la base
            positions.setX(i, positions.getX(i) + (Math.random() - 0.5) * deform);
            positions.setZ(i, positions.getZ(i) + (Math.random() - 0.5) * deform);
        }
        positions.needsUpdate = true;
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4e342e, roughness: 1.0 }); 
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 11;
        this.sprite3D.add(trunk);

        // Ramas visibles
        const branchGeo = new THREE.CylinderGeometry(0.5, 1.0, 10, 8);
        const branchPositions = [
            { pos: [3, 16, 2], rot: [0, 0, -Math.PI/3] },
            { pos: [-3, 14, -2], rot: [Math.PI/4, 0, Math.PI/3] },
            { pos: [0, 18, -4], rot: [-Math.PI/3, 0, 0] }
        ];
        branchPositions.forEach(b => {
            const branch = new THREE.Mesh(branchGeo, trunkMat);
            branch.position.set(...b.pos);
            branch.rotation.set(...b.rot);
            this.sprite3D.add(branch);
        });
        
        // Materiales de hojas (Claro, Medio, Oscuro)
        const matLight = new THREE.MeshStandardMaterial({ color: 0x43a047, roughness: 0.9 });
        const matMid = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.9 });
        const matDark = new THREE.MeshStandardMaterial({ color: 0x1b5e20, roughness: 0.9 });
        
        // Copa principal y muchos cúmulos secundarios para dar volumen real
        const mainGeo = new THREE.DodecahedronGeometry(11, 2);
        const subGeo1 = new THREE.DodecahedronGeometry(7, 1);
        const subGeo2 = new THREE.DodecahedronGeometry(5, 1);
        
        const addCluster = (geo, mat, x, y, z, sX=1, sY=1, sZ=1) => {
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(x, y, z);
            mesh.scale.set(sX, sY, sZ);
            mesh.rotation.set(Math.random(), Math.random(), Math.random());
            this.sprite3D.add(mesh);
        };

        addCluster(mainGeo, matMid, 0, 24, 0, 1.2, 0.9, 1.2);
        addCluster(subGeo1, matLight, 8, 24, 4);
        addCluster(subGeo1, matDark, -8, 22, -4);
        addCluster(subGeo1, matMid, 2, 28, -8);
        addCluster(subGeo2, matLight, -5, 18, 7);
        addCluster(subGeo2, matDark, 7, 16, -5);
        addCluster(subGeo1, matMid, 0, 20, 8);
        addCluster(subGeo2, matLight, -9, 26, 2);
    }
    
    // --- ETAPA 3: Árbol con Limones ---
    buildRealisticFruitTree() {
        this.buildRealisticAdultTree(); 
        
        const lemonMat = new THREE.MeshStandardMaterial({ color: 0xffeb3b, roughness: 0.4, metalness: 0.1 }); 
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x4caf50, side: THREE.DoubleSide });

        // Limones con forma un poco más de huso
        const lemonGeo = new THREE.SphereGeometry(1.3, 16, 16); 
        lemonGeo.scale(0.9, 1.3, 0.9); 
        
        // Cientos de limones esparcidos por los cúmulos
        const lemonPositions = [
            {x: 10, y: 24, z: 4}, {x: -9, y: 21, z: 5}, {x: 2, y: 30, z: -8}, 
            {x: 6, y: 19, z: 9}, {x: -6, y: 26, z: -6}, {x: 3, y: 22, z: 2},
            {x: -3, y: 18, z: 8}, {x: 9, y: 27, z: -3}, {x: -10, y: 24, z: -2}, 
            {x: 7, y: 22, z: -7}, {x: 0, y: 28, z: 6}, {x: -11, y: 27, z: 1},
            {x: 4, y: 25, z: 10}, {x: 8, y: 17, z: -4}, {x: -5, y: 30, z: -2}
        ];
        
        lemonPositions.forEach(pos => {
            const group = new THREE.Group();
            
            const lemon = new THREE.Mesh(lemonGeo, lemonMat);
            lemon.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            group.add(lemon);

            // Pequeña hoja en la base del limón
            const miniLeaf = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), leafMat);
            miniLeaf.position.set(0, 1.4, 0);
            miniLeaf.rotation.set(-Math.PI/2, 0, 0);
            group.add(miniLeaf);

            group.position.set(pos.x, pos.y, pos.z);
            
            // Orientar hacia abajo simulando peso
            group.rotation.x = Math.PI / 8 + Math.random() * 0.2;
            group.rotation.z = (Math.random() - 0.5) * 0.5;

            this.sprite3D.add(group);
        });
        
        this.isHarvestable = true;
    }
    
    clearMesh() {
        while(this.sprite3D.children.length > 0){ 
            this.sprite3D.remove(this.sprite3D.children[0]); 
        }
    }
    
    update() {
        if (this.stage < 3) {
            this.age += 0.016; 
            
            if (this.stage === 0 && this.age > this.growthTimes[0]) {
                this.stage = 1;
                this.buildRealisticSmallTree();
            } else if (this.stage === 1 && this.age > this.growthTimes[1]) {
                this.stage = 2;
                this.buildRealisticAdultTree();
            } else if (this.stage === 2 && this.age > this.growthTimes[2]) {
                this.stage = 3;
                this.buildRealisticFruitTree();
            }
        }
    }
    
    interact() {
        if (this.isHarvestable) {
            if (!player.inventory['lemon']) player.inventory['lemon'] = 0;
            const cantidadCosechada = 6; // Árbol más grande = más limones
            player.inventory['lemon'] += cantidadCosechada; 
            
            if (typeof showLootNotification === 'function') {
                showLootNotification('lemon', cantidadCosechada);
            }
            
            this.stage = 2;
            this.age = this.growthTimes[1] + 1; 
            this.isHarvestable = false;
            this.buildRealisticAdultTree();
            
            if (typeof updateUI === 'function') updateUI();
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // --- SISTEMA DE CACHÉ DE RASTERIZACIÓN ---
        if (!this.cachedCanvas || this.cachedStage !== this.stage) {
            this.cachedCanvas = document.createElement('canvas');
            this.cachedCanvas.width = 240;
            this.cachedCanvas.height = 320;
            
            // Abriendo la función del canvas
            const cCtx = this.cachedCanvas.getContext('2d');
            cCtx.translate(120, 280); 

            if (this.stage === 0) {
                // Brote 2D con degradados
                let stemGrad = cCtx.createLinearGradient(-3, -16, 3, 0);
                stemGrad.addColorStop(0, '#558b2f');
                stemGrad.addColorStop(1, '#33691e');
                cCtx.fillStyle = stemGrad; 
                cCtx.beginPath();
                cCtx.moveTo(-2, 0); cCtx.quadraticCurveTo(-4, -8, -1, -16);
                cCtx.lineTo(2, -16); cCtx.quadraticCurveTo(-1, -8, 2, 0);
                cCtx.fill();

                const drawLeaf2D = (lx, ly, rx, ry, rot, c1, c2) => {
                    let leafGrad = cCtx.createLinearGradient(lx-rx, ly-ry, lx+rx, ly+ry);
                    leafGrad.addColorStop(0, c1); leafGrad.addColorStop(1, c2);
                    cCtx.fillStyle = leafGrad;
                    cCtx.beginPath();
                    cCtx.ellipse(lx, ly, rx, ry, rot, 0, Math.PI * 2);
                    cCtx.fill();
                };
                drawLeaf2D(8, -14, 10, 4, Math.PI / 5, '#81c784', '#388e3c');
                drawLeaf2D(-7, -18, 9, 3.5, -Math.PI / 4, '#66bb6a', '#2e7d32');
                drawLeaf2D(4, -22, 6, 2.5, Math.PI / 2, '#a5d6a7', '#4caf50');

            } else if (this.stage === 1) {
                // Árbol Joven 2D detallado
                let trunkGrad = cCtx.createLinearGradient(-7, -30, 7, 0);
                trunkGrad.addColorStop(0, '#6d4c41'); trunkGrad.addColorStop(1, '#3e2723');
                cCtx.fillStyle = trunkGrad; 
                cCtx.beginPath();
                cCtx.moveTo(-6, 0); cCtx.lineTo(-4, -30); cCtx.lineTo(4, -30); cCtx.lineTo(6, 0);
                cCtx.fill();
                
                let leafGrad = cCtx.createRadialGradient(0, -45, 0, 0, -40, 28);
                leafGrad.addColorStop(0, '#4caf50'); leafGrad.addColorStop(1, '#1b5e20');
                cCtx.fillStyle = leafGrad; 
                cCtx.beginPath();
                cCtx.arc(0, -42, 22, 0, Math.PI*2); cCtx.fill();
                cCtx.beginPath();
                cCtx.arc(-10, -32, 14, 0, Math.PI*2); cCtx.fill();
                cCtx.beginPath();
                cCtx.arc(10, -34, 16, 0, Math.PI*2); cCtx.fill();

            } else {
                // Árbol Adulto 2D
                if (typeof Assets !== 'undefined' && Assets.tree && Assets.tree.complete) {
                    let s = 80; 
                    cCtx.drawImage(Assets.tree, -s / 2, -s * 1.33 * 0.92, s, s * 1.33);
                } else {
                    // Dibujo procedural gigante con texturas y volumen
                    let trunkGrad = cCtx.createLinearGradient(-12, 0, 12, 0);
                    trunkGrad.addColorStop(0, '#3e2723'); trunkGrad.addColorStop(0.5, '#5d4037'); trunkGrad.addColorStop(1, '#2d1a11');
                    cCtx.fillStyle = trunkGrad;
                    cCtx.beginPath();
                    cCtx.moveTo(-16, 0); cCtx.quadraticCurveTo(-8, -20, -10, -46);
                    cCtx.lineTo(10, -46); cCtx.quadraticCurveTo(8, -20, 16, 0);
                    cCtx.fill();
                    
                    // Ramas
                    cCtx.fillRect(-18, -36, 14, 6); cCtx.fillRect(4, -40, 16, 8);

                    // Función para dibujar cúmulos de hojas
                    const drawCanopy = (x, y, r, c1, c2) => {
                        let grad = cCtx.createRadialGradient(x-r*0.3, y-r*0.3, 0, x, y, r);
                        grad.addColorStop(0, c1); grad.addColorStop(1, c2);
                        cCtx.fillStyle = grad;
                        cCtx.beginPath(); cCtx.arc(x, y, r, 0, Math.PI * 2); cCtx.fill();
                    };

                    drawCanopy(-24, -64, 24, '#388e3c', '#1b5e20');
                    drawCanopy(28, -54, 26, '#388e3c', '#1b5e20');
                    drawCanopy(12, -80, 28, '#4caf50', '#2e7d32');
                    drawCanopy(-16, -44, 22, '#2e7d32', '#0d3b0c');
                    drawCanopy(0, -60, 38, '#66bb6a', '#2e7d32'); // Centro
                }
                
                if (this.stage === 3) {
                    // Limones 2D con degradado radial
                    const drawLemon2D = (x, y, radiusX, radiusY, rotation) => {
                        cCtx.save();
                        cCtx.translate(x, y);
                        cCtx.rotate(rotation);
                        
                        let grad = cCtx.createRadialGradient(-radiusX*0.3, -radiusY*0.3, 0, 0, 0, Math.max(radiusX, radiusY));
                        grad.addColorStop(0, '#ffff8d'); // Brillo
                        grad.addColorStop(0.7, '#ffeb3b'); // Color base
                        grad.addColorStop(1, '#fbc02d'); // Sombra
                        
                        cCtx.fillStyle = grad;
                        cCtx.beginPath();
                        cCtx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
                        cCtx.fill();
                        
                        // Detalle verde (Punta)
                        cCtx.fillStyle = '#4caf50';
                        cCtx.beginPath(); cCtx.arc(0, -radiusY, 2, 0, Math.PI*2); cCtx.fill();
                        
                        cCtx.restore();
                    };

                    // Distribución orgánica
                    drawLemon2D(-28, -50, 6, 8, Math.PI / 6);
                    drawLemon2D(24, -66, 5.5, 7.5, -Math.PI / 8);
                    drawLemon2D(6, -84, 6.5, 8.5, Math.PI / 12);
                    drawLemon2D(-12, -76, 5, 7, -Math.PI / 4);
                    drawLemon2D(36, -44, 5.5, 7.5, Math.PI / 3);
                    drawLemon2D(-40, -62, 6, 8, -Math.PI / 10);
                    drawLemon2D(12, -50, 5.8, 7.8, -Math.PI / 5);
                    drawLemon2D(-4, -40, 6, 8, 0);
                    drawLemon2D(18, -28, 5, 7, Math.PI/4);
                }
            }
            
            this.cachedStage = this.stage;
        }
        
        // Dibujamos el canvas entero en un único trazo a máxima velocidad
        ctx.drawImage(this.cachedCanvas, -120, -280);
        
        ctx.restore();
    }
}