// planelite lite/npcRender.js

NPCBase.prototype.draw = function(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);

    const v = this.visuals;
    const cSkin = v.skin;
    const cShirt = v.shirt;
    const cArmor = v.shirt; 
    const cPants = v.pants;
    const cCalf = v.pants; 
    const cHair = v.hair;
    const cCape = v.capeColor;
    const cPack = '#8b5a2b';
    const cBoots = v.shoes;
    const cGlove = v.skin; 
    const cShadow = 'rgba(0,0,0,0.3)';

    // Sombra suave en el suelo
    ctx.fillStyle = cShadow;
    ctx.beginPath();
    ctx.ellipse(0, 5, 16, 7, 0, 0, Math.PI*2);
    ctx.fill();

    let bounce = this.isMoving ? Math.abs(Math.sin(this.moveTimer)) * 2 : 0;
    let swing = this.isMoving ? Math.sin(this.moveTimer) * 20 : 0;
    
    ctx.translate(0, -bounce - 14);

    const drawArticulatedLimb = (x, y, w, len1, len2, col1, col2, ang1, ang2, isLeg, dirFace) => {
        ctx.save();
        ctx.translate(x, y);
        
        ctx.shadowColor = 'rgba(0,0,0,0.2)';
        ctx.shadowBlur = 2;
        ctx.shadowOffsetY = 1;

        // Parte Superior
        ctx.rotate(ang1 * Math.PI / 180);
        ctx.fillStyle = col1;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(-w/2, 0, w, len1, w/2);
        else ctx.fillRect(-w/2, 0, w, len1);
        ctx.fill();

        // Parte Inferior
        ctx.translate(0, len1 - w/2);
        ctx.rotate(ang2 * Math.PI / 180);
        ctx.fillStyle = col2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(-w/2.2, 0, w*0.9, len2, w/2);
        else ctx.fillRect(-w/2.2, 0, w*0.9, len2);
        ctx.fill();

        // Extremo (Mano/Pie)
        ctx.translate(0, len2);
        ctx.shadowColor = 'transparent';

        if (isLeg) {
            ctx.fillStyle = cBoots;
            ctx.beginPath();
            if (dirFace === 'left') {
                if (ctx.roundRect) ctx.roundRect(-w/2 - 4, -4, w + 4, 8, 3); else ctx.fillRect(-w/2 - 4, -4, w + 4, 8);
            } else if (dirFace === 'right') {
                if (ctx.roundRect) ctx.roundRect(-w/2, -4, w + 4, 8, 3); else ctx.fillRect(-w/2, -4, w + 4, 8);
            } else {
                if (ctx.roundRect) ctx.roundRect(-w/1.5, -4, w*1.3, 7, 3); else ctx.fillRect(-w/1.5, -4, w*1.3, 7);
            }
            ctx.fill();
        } else {
            ctx.fillStyle = cGlove;
            ctx.beginPath();
            ctx.arc(0, 0, w/1.6, 0, Math.PI*2);
            ctx.fill();
            
            let tX = w/3;
            if (dirFace === 'down' && x > 0) tX = -w/3; 
            if (dirFace === 'up' && x < 0) tX = -w/3;   
            if (dirFace === 'left') tX = -w/3;          

            ctx.fillStyle = cSkin; 
            ctx.beginPath();
            ctx.arc(tX, -1, w/2.5, 0, Math.PI*2);
            ctx.fill();
        }
        ctx.restore();
    };

    if (this.facing === 'up') {
        let elbowSwingL = Math.max(0, -swing * 0.5); 
        let elbowSwingR = Math.max(0, swing * 0.5);
        
        drawArticulatedLimb(-11, -20, 6, 10, 10, cShirt, cShirt, swing, elbowSwingL, false, 'up'); 
        if (!this.equipment.weapon && this.attackAnim === 0) {
            drawArticulatedLimb(11, -20, 6, 10, 10, cShirt, cShirt, -swing, elbowSwingR, false, 'up'); 
        }

        let kneeSwingL = swing > 0 ? swing * 0.8 : 0; 
        let kneeSwingR = -swing > 0 ? -swing * 0.8 : 0;
        drawArticulatedLimb(-5, -4, 7, 10, 10, cPants, cCalf, -swing, kneeSwingL, true, 'up');
        drawArticulatedLimb(5, -4, 7, 10, 10, cPants, cCalf, swing, kneeSwingR, true, 'up');

        if (v.hasCape) {
            ctx.fillStyle = cCape;
            ctx.beginPath();
            ctx.moveTo(-7, -20);
            ctx.quadraticCurveTo(-18 - (swing*0.4), 0, -14 + (swing*0.2), 14);
            ctx.lineTo(14 + (swing*0.2), 14);
            ctx.quadraticCurveTo(18 - (swing*0.4), 0, 7, -20);
            ctx.fill();
        }

        if (v.hasBackpack) {
            ctx.fillStyle = 'rgba(0,0,0,0.4)'; 
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-7, -20, 14, 15, 4); else ctx.fillRect(-7, -20, 14, 15);
            ctx.fill();
            
            ctx.fillStyle = cPack;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-7, -22, 14, 15, 4); else ctx.fillRect(-7, -22, 14, 15);
            ctx.fill();
        }

        ctx.fillStyle = 'rgba(0,0,0,0.3)'; 
        ctx.beginPath(); ctx.ellipse(0, -25, 6, 6, 0, 0, Math.PI*2); ctx.fill();
        
        if (v.hairStyle > 0) {
            ctx.fillStyle = 'rgba(0,0,0,0.2)'; 
            ctx.beginPath(); ctx.ellipse(0, -26, 11, 11, 0, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = cHair;
            ctx.beginPath(); ctx.ellipse(0, -28, 11, 11, 0, 0, Math.PI*2); ctx.fill();
            
            if (v.hairStyle === 2) {
                ctx.beginPath(); ctx.ellipse(0, -20, 12, 12, 0, 0, Math.PI*2); ctx.fill(); 
            }
        } else {
            ctx.fillStyle = cSkin;
            ctx.beginPath(); ctx.ellipse(0, -28, 10, 10, 0, 0, Math.PI*2); ctx.fill();
        }

    } else if (this.facing === 'down') {
        if (v.hasCape) {
            ctx.fillStyle = cCape;
            if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-14, -18, 28, 32, 6); ctx.fill(); }
        }

        let kneeSwingL = -swing > 0 ? -swing * 0.8 : 0; 
        let kneeSwingR = swing > 0 ? swing * 0.8 : 0;
        drawArticulatedLimb(-5, -4, 7, 10, 10, cPants, cCalf, swing, kneeSwingL, true, 'down');
        drawArticulatedLimb(5, -4, 7, 10, 10, cPants, cCalf, -swing, kneeSwingR, true, 'down');

        ctx.fillStyle = 'rgba(0,0,0,0.3)'; 
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-8, -22, 16, 20, 7); ctx.fill(); }
        
        ctx.fillStyle = cShirt;
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-7.5, -23, 15, 20, 7); ctx.fill(); }

        ctx.fillStyle = cArmor;
        ctx.beginPath(); ctx.ellipse(0, -22, 7, 3, 0, 0, Math.PI); ctx.fill();

        ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-7, -8, 14, 4); 
        ctx.fillStyle = '#f1c40f'; ctx.fillRect(-2, -9, 4, 6);  

        ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-3, -27, 6, 6);
        ctx.fillStyle = cSkin; ctx.fillRect(-2, -27, 4, 6);
        
        ctx.beginPath(); ctx.arc(-10, -28, 3, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(10, -28, 3, 0, Math.PI*2); ctx.fill();

        ctx.fillStyle = cSkin;
        ctx.beginPath(); ctx.ellipse(0, -30, 10, 11, 0, 0, Math.PI*2); ctx.fill();

        ctx.fillStyle = '#2c3e50';
        ctx.beginPath(); ctx.arc(-4, -29, 2, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(4, -29, 2, 0, Math.PI*2); ctx.fill();
        
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = v.hairStyle > 0 ? cHair : '#2c1e16';
        ctx.beginPath();
        if (this.attackAnim > 0) {
            ctx.moveTo(-7, -33); ctx.lineTo(-2, -31); 
            ctx.moveTo(7, -33); ctx.lineTo(2, -31);  
        } else {
            ctx.moveTo(-6, -32); ctx.quadraticCurveTo(-4, -33, -2, -32); 
            ctx.moveTo(6, -32); ctx.quadraticCurveTo(4, -33, 2, -32); 
        }
        ctx.stroke();

        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.arc(0, -26, 1.5, 0, Math.PI*2); ctx.fill(); 
        ctx.strokeStyle = 'rgba(0,0,0,0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-2, -23); ctx.quadraticCurveTo(0, -21, 2, -23); ctx.stroke();

        if (v.hairStyle > 0) {
            ctx.fillStyle = cHair;
            ctx.beginPath(); ctx.arc(0, -33, 11, Math.PI, 0); ctx.fill();
            
            if (v.hairStyle === 2) {
                ctx.beginPath();
                ctx.moveTo(-11, -33); ctx.quadraticCurveTo(-8, -22, -5, -27); 
                ctx.quadraticCurveTo(0, -20, 5, -27); ctx.quadraticCurveTo(8, -22, 11, -33); 
                ctx.fill();
            } else {
                ctx.beginPath(); ctx.rect(-10, -34, 20, 5); ctx.fill(); 
            }
        }

        ctx.fillStyle = cArmor;
        ctx.beginPath(); ctx.arc(-11, -21, 4, Math.PI, 0); ctx.fill();
        if (!this.equipment.weapon && this.attackAnim === 0) {
            ctx.beginPath(); ctx.arc(11, -21, 4, Math.PI, 0); ctx.fill();
        }

        let elbowSwingL = Math.abs(swing) * 0.4; 
        let elbowSwingR = Math.abs(swing) * 0.4;
        drawArticulatedLimb(-11, -21, 6, 10, 10, cShirt, cShirt, -swing, elbowSwingL, false, 'down'); 

        if (!this.equipment.weapon && this.attackAnim === 0) {
            drawArticulatedLimb(11, -21, 6, 10, 10, cShirt, cShirt, swing, elbowSwingR, false, 'down'); 
        }

    } else {
        let dir = this.facing === 'right' ? 1 : -1;
        
        let elbowSwingB = Math.abs(swing) * 0.5;
        drawArticulatedLimb(2 * dir, -21, 6, 10, 10, cShirt, cShirt, swing * dir, elbowSwingB, false, this.facing);
        
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath(); ctx.arc(2 * dir, -21, 6, 0, Math.PI*2); ctx.fill();

        if (v.hasCape) {
            ctx.fillStyle = cCape;
            ctx.beginPath();
            ctx.moveTo(-2 * dir, -20);
            ctx.quadraticCurveTo(-18 * dir - (swing * dir * 0.5), -5, -16 * dir - (swing * dir * 0.5), 12);
            ctx.lineTo(-6 * dir, 12);
            ctx.quadraticCurveTo(-8 * dir, -5, 2 * dir, -20);
            ctx.fill();
        }

        let kneeSwingB = (swing * dir) < 0 ? Math.abs(swing) * 0.9 : 0;
        drawArticulatedLimb(0, -4, 7, 10, 10, cPants, cCalf, -swing * dir, kneeSwingB, true, this.facing);

        if (v.hasBackpack) {
            ctx.fillStyle = cPack;
            if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-9 * dir, -21, 6, 15, 3); ctx.fill(); }
        }
        
        ctx.fillStyle = cShirt;
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-4, -22, 10, 20, 5); ctx.fill(); }

        ctx.fillStyle = cArmor; ctx.fillRect(-4, -22, 10, 3);
        ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-4, -8, 10, 4);

        let kneeSwingF = (swing * dir) > 0 ? Math.abs(swing) * 0.9 : 0;
        drawArticulatedLimb(1 * dir, -4, 7, 10, 10, cPants, cCalf, swing * dir, kneeSwingF, true, this.facing);
        
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath(); ctx.ellipse(2 * dir, -29, 9, 10, 0, 0, Math.PI*2); ctx.fill(); 
        
        ctx.fillStyle = cSkin;
        ctx.beginPath(); ctx.ellipse(3 * dir, -30, 9, 10, 0, 0, Math.PI*2); ctx.fill(); 
        
        ctx.beginPath(); ctx.arc(11 * dir, -29, 2, 0, Math.PI*2); ctx.fill(); 

        ctx.fillStyle = 'rgba(0,0,0,0.15)'; 
        ctx.beginPath(); ctx.arc(-2 * dir, -29, 2.5, 0, Math.PI*2); ctx.fill();

        ctx.fillStyle = '#2c3e50'; 
        ctx.beginPath(); ctx.arc(8 * dir, -31, 1.8, 0, Math.PI*2); ctx.fill();
        
        ctx.strokeStyle = v.hairStyle > 0 ? cHair : '#2c1e16'; 
        ctx.lineWidth = 1.5;
        ctx.beginPath(); 
        if (this.attackAnim > 0) {
            ctx.moveTo(5 * dir, -34); ctx.lineTo(10 * dir, -32);
        } else {
            ctx.moveTo(6 * dir, -33); ctx.quadraticCurveTo(8 * dir, -34, 10 * dir, -33);
        }
        ctx.stroke();
        
        if (v.hairStyle > 0) {
            ctx.fillStyle = cHair;
            ctx.beginPath(); ctx.ellipse(0, -32, 10, 10, 0, 0, Math.PI*2); ctx.fill();
            
            if (v.hairStyle === 2) {
                ctx.beginPath(); ctx.ellipse(-5 * dir, -22, 5, 8, (20 * dir) * Math.PI/180, 0, Math.PI*2); ctx.fill();
            }
        }

        if (!this.equipment.weapon && this.attackAnim === 0) {
            ctx.fillStyle = cArmor;
            ctx.beginPath(); ctx.arc(1 * dir, -21, 4, Math.PI, 0); ctx.fill();
            
            let elbowSwingF = Math.abs(swing) * 0.5;
            drawArticulatedLimb(1 * dir, -21, 6, 10, 10, cShirt, cShirt, -swing * dir, elbowSwingF, false, this.facing);
        }
    }

    // --- SISTEMA DE ARMAS Y ATAQUES ---
    if (this.equipment.weapon || this.attackAnim > 0) {
        ctx.save();
        
        let baseRotation, swingRotation;
        let shoulderX, shoulderY = -21;

        if (this.facing === 'up') {
            shoulderX = 11;
            baseRotation = -Math.PI / 2; 
            swingRotation = this.attackAnim * (Math.PI * 0.6); 
        } else if (this.facing === 'down') {
            shoulderX = 11;
            baseRotation = Math.PI / 6; 
            swingRotation = this.attackAnim * (Math.PI * 0.7); 
        } else {
            let dir = this.facing === 'right' ? 1 : -1;
            shoulderX = dir * 1;
            if (dir === -1) ctx.scale(-1, 1);
            baseRotation = -Math.PI / 2.5; 
            swingRotation = this.attackAnim * (Math.PI * 0.8);
        }

        ctx.translate(shoulderX, shoulderY);
        ctx.rotate(baseRotation + swingRotation);

        ctx.fillStyle = cArmor;
        ctx.beginPath(); ctx.arc(0, 0, 4, Math.PI, 0); ctx.fill();

        let attackElbowBend = this.attackAnim * 45; 
        
        ctx.fillStyle = cShirt;
        if (ctx.roundRect) ctx.roundRect(-3, 0, 6, 10, 3);
        else ctx.fillRect(-3, 0, 6, 10);
        ctx.fill();

        ctx.translate(0, 10);
        ctx.rotate(-attackElbowBend * Math.PI / 180);

        ctx.fillStyle = cShirt;
        if (ctx.roundRect) ctx.roundRect(-2.5, 0, 5, 10, 2.5);
        else ctx.fillRect(-2.5, 0, 5, 10);
        ctx.fill();

        ctx.translate(0, 10);

        ctx.fillStyle = cGlove;
        ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = cSkin; 
        ctx.beginPath(); ctx.arc(2, -1, 2, 0, Math.PI*2); ctx.fill();

        if (this.equipment.weapon) {
            if (!window.WeaponAssets) window.WeaponAssets = {};
            let wImg = window.WeaponAssets[this.equipment.weapon];
            
            if (!wImg) {
                wImg = new Image();
                wImg.src = typeof getIcon === 'function' ? getIcon(this.equipment.weapon) : '';
                window.WeaponAssets[this.equipment.weapon] = wImg;
            }
            
            if (wImg && wImg.complete) {
                ctx.drawImage(wImg, -14, -28, 28, 28);
            }
        }
        
        ctx.restore();
    }
    
    ctx.restore();
};