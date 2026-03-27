// --- GENERADOR DE TEXTURAS PROCEDURALES DE ALTA CALIDAD ---
function generatePlayerTexture(type) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    if (type === 'skin') {
        ctx.fillStyle = '#d7ccc8';
        ctx.fillRect(0, 0, 512, 512);
        for(let i = 0; i < 20000; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(180, 160, 150, 0.15)' : 'rgba(230, 215, 210, 0.15)';
            ctx.beginPath();
            ctx.arc(Math.random() * 512, Math.random() * 512, Math.random() * 2, 0, Math.PI * 2);
            ctx.fill();
        }
    } else if (type === 'face') {
        ctx.fillStyle = '#d7ccc8';
        ctx.fillRect(0, 0, 512, 512);
        
        ctx.fillStyle = '#2c1e16';
        ctx.fillRect(0, 0, 512, 120); 
        ctx.fillRect(0, 0, 100, 512); 
        ctx.fillRect(412, 0, 100, 512); 

        ctx.fillStyle = '#ffffff'; 
        ctx.fillRect(180, 220, 50, 25);
        ctx.fillRect(282, 220, 50, 25);
        ctx.fillStyle = '#3498db'; 
        ctx.fillRect(195, 220, 20, 25);
        ctx.fillRect(297, 220, 20, 25);
        ctx.fillStyle = '#000000'; 
        ctx.fillRect(202, 225, 6, 15);
        ctx.fillRect(304, 225, 6, 15);

        ctx.fillStyle = '#2c1e16';
        for(let i=0; i<60; i+=2) {
            ctx.fillRect(175 + i, 185 + Math.random()*8, 3, 12);
            ctx.fillRect(277 + i, 185 + Math.random()*8, 3, 12);
        }

        ctx.fillStyle = '#8d6e63';
        ctx.beginPath();
        ctx.arc(256, 360, 35, 0, Math.PI, false);
        ctx.fill();
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(226, 358, 60, 4);
    } else if (type === 'hair') {
        ctx.fillStyle = '#2c1e16';
        ctx.fillRect(0, 0, 512, 512);
        for(let i = 0; i < 512; i += 3) {
            ctx.fillStyle = Math.random() > 0.5 ? '#1a110c' : '#3e2723';
            ctx.beginPath();
            ctx.arc(256, 256, Math.random() * 256, 0, Math.PI * 2);
            ctx.strokeStyle = ctx.fillStyle;
            ctx.stroke();
        }
    } else if (type === 'shirt') {
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        for(let i = 0; i < 512; i += 4) {
            ctx.fillRect(i, 0, 1, 512);
            ctx.fillRect(0, i, 512, 1);
        }
        for(let i = 0; i < 50; i++) {
            ctx.beginPath();
            ctx.moveTo(Math.random() * 512, 0);
            ctx.quadraticCurveTo(Math.random() * 512, Math.random() * 512, Math.random() * 512, 512);
            ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = Math.random() * 15 + 5;
            ctx.stroke();
        }
    } else if (type === 'pants') {
        ctx.fillStyle = '#3e2723';
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        for(let i = 0; i < 1024; i += 4) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i - 512, 512);
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    } else if (type === 'shoes') {
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, 512, 512);
        for(let i = 0; i < 30000; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(60,60,60,0.6)' : 'rgba(0,0,0,0.9)';
            ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
        }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
}

const texSkin = generatePlayerTexture('skin');
const texFace = generatePlayerTexture('face');
const texHair = generatePlayerTexture('hair');
const texShirt = generatePlayerTexture('shirt');
const texPants = generatePlayerTexture('pants');
const texShoes = generatePlayerTexture('shoes');

const skinMat = new THREE.MeshStandardMaterial({ map: texSkin, roughness: 0.6, bumpMap: texSkin, bumpScale: 0.02 });
const faceMat = new THREE.MeshStandardMaterial({ map: texFace, roughness: 0.6 });
const hairMat = new THREE.MeshStandardMaterial({ map: texHair, roughness: 0.9, bumpMap: texHair, bumpScale: 0.08 });
const shirtMat = new THREE.MeshStandardMaterial({ map: texShirt, roughness: 0.9, bumpMap: texShirt, bumpScale: 0.06 });
const pantsMat = new THREE.MeshStandardMaterial({ map: texPants, roughness: 1.0, bumpMap: texPants, bumpScale: 0.08 });
const shoesMat = new THREE.MeshStandardMaterial({ map: texShoes, roughness: 0.4, bumpMap: texShoes, bumpScale: 0.05 });