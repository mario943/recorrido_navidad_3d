import * as THREE from 'three';

export class MunecoNieve {
    constructor() {

        this.muneco = new THREE.Group();

        // MATERIALES
        const snowMaterial = new THREE.MeshStandardMaterial({
            color: 0xF8F9FA,
            roughness: 0.85
        });

        const coalMaterial = new THREE.MeshStandardMaterial({
            color: 0x1E1E24,
            roughness: 0.7
        });

        const carrotMaterial = new THREE.MeshStandardMaterial({
            color: 0xFF7B00,
            roughness: 0.6
        });

        const woodMaterial = new THREE.MeshStandardMaterial({
            color: 0x6F4E37,
            roughness: 0.9
        });

        const scarfMaterial = new THREE.MeshStandardMaterial({
            color: 0xE63946,
            roughness: 0.8
        });

        // =========================
        // CUERPO (3 ESFERAS APILADAS)
        // =========================
        
        // Bola Inferior (Base)
        const bottomGeometry = new THREE.SphereGeometry(1.1, 24, 24);
        const bottomSphere = new THREE.Mesh(bottomGeometry, snowMaterial);
        bottomSphere.position.y = 1.0;
        bottomSphere.castShadow = true;
        bottomSphere.receiveShadow = true;
        this.muneco.add(bottomSphere);

        // Bola Media (Torso)
        const middleGeometry = new THREE.SphereGeometry(0.82, 24, 24);
        const middleSphere = new THREE.Mesh(middleGeometry, snowMaterial);
        middleSphere.position.y = 2.55;
        middleSphere.castShadow = true;
        middleSphere.receiveShadow = true;
        this.muneco.add(middleSphere);

        // Bola Superior (Cabeza)
        const headGeometry = new THREE.SphereGeometry(0.58, 24, 24);
        const headSphere = new THREE.Mesh(headGeometry, snowMaterial);
        headSphere.position.y = 3.75;
        headSphere.castShadow = true;
        headSphere.receiveShadow = true;
        this.muneco.add(headSphere);

        // =========================
        // BOTONES DE CARBÓN
        // =========================
        const buttonGeometry = new THREE.SphereGeometry(0.08, 12, 12);

        const button1 = new THREE.Mesh(buttonGeometry, coalMaterial);
        button1.position.set(0, 2.85, 0.76);
        button1.castShadow = true;
        this.muneco.add(button1);

        const button2 = new THREE.Mesh(buttonGeometry, coalMaterial);
        button2.position.set(0, 2.55, 0.82);
        button2.castShadow = true;
        this.muneco.add(button2);

        const button3 = new THREE.Mesh(buttonGeometry, coalMaterial);
        button3.position.set(0, 2.25, 0.76);
        button3.castShadow = true;
        this.muneco.add(button3);

        // =========================
        // CARA (OJOS, NARIZ Y SONRISA)
        // =========================
        
        // Ojos
        const eyeGeometry = new THREE.SphereGeometry(0.07, 12, 12);

        const leftEye = new THREE.Mesh(eyeGeometry, coalMaterial);
        leftEye.position.set(-0.2, 3.88, 0.52);
        this.muneco.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeometry, coalMaterial);
        rightEye.position.set(0.2, 3.88, 0.52);
        this.muneco.add(rightEye);

        // Nariz de Zanahoria
        const noseGeometry = new THREE.ConeGeometry(0.09, 0.55, 16);
        const nose = new THREE.Mesh(noseGeometry, carrotMaterial);
        nose.position.set(0, 3.72, 0.78);
        nose.rotation.x = Math.PI / 2;
        nose.castShadow = true;
        this.muneco.add(nose);

        // Sonrisa (Piedritas de carbón)
        const mouthDotGeometry = new THREE.SphereGeometry(0.04, 10, 10);
        const smilePositions = [
            [-0.22, 3.55, 0.50],
            [-0.11, 3.48, 0.54],
            [0.0,   3.46, 0.55],
            [0.11,  3.48, 0.54],
            [0.22,  3.55, 0.50]
        ];

        smilePositions.forEach(pos => {
            const dot = new THREE.Mesh(mouthDotGeometry, coalMaterial);
            dot.position.set(pos[0], pos[1], pos[2]);
            this.muneco.add(dot);
        });

        // =========================
        // BUFANDA
        // =========================
        const scarfRingGeometry = new THREE.TorusGeometry(0.56, 0.12, 16, 32);
        const scarfRing = new THREE.Mesh(scarfRingGeometry, scarfMaterial);
        scarfRing.position.set(0, 3.22, 0);
        scarfRing.rotation.x = Math.PI / 2;
        scarfRing.castShadow = true;
        scarfRing.receiveShadow = true;
        this.muneco.add(scarfRing);

        // Extremo colgante de la bufanda
        const scarfTailGeometry = new THREE.BoxGeometry(0.24, 0.85, 0.08);
        const scarfTail = new THREE.Mesh(scarfTailGeometry, scarfMaterial);
        scarfTail.position.set(0.32, 2.8, 0.52);
        scarfTail.rotation.z = -0.15;
        scarfTail.rotation.x = -0.2;
        scarfTail.castShadow = true;
        this.muneco.add(scarfTail);

        // =========================
        // SOMBRERO DE COPA
        // =========================
        
        // Ala del sombrero
        const brimGeometry = new THREE.CylinderGeometry(0.75, 0.75, 0.08, 24);
        const brim = new THREE.Mesh(brimGeometry, coalMaterial);
        brim.position.set(0, 4.25, 0);
        brim.castShadow = true;
        brim.receiveShadow = true;
        this.muneco.add(brim);

        // Cinta roja del sombrero
        const ribbonGeometry = new THREE.CylinderGeometry(0.47, 0.47, 0.12, 24);
        const ribbon = new THREE.Mesh(ribbonGeometry, scarfMaterial);
        ribbon.position.set(0, 4.35, 0);
        ribbon.castShadow = true;
        this.muneco.add(ribbon);

        // Copa del sombrero
        const crownGeometry = new THREE.CylinderGeometry(0.45, 0.45, 0.75, 24);
        const crown = new THREE.Mesh(crownGeometry, coalMaterial);
        crown.position.set(0, 4.72, 0);
        crown.castShadow = true;
        crown.receiveShadow = true;
        this.muneco.add(crown);

        // =========================
        // BRAZOS DE RAMA
        // =========================
        const armGeometry = new THREE.CylinderGeometry(0.05, 0.07, 1.3, 12);

        // Brazo Izquierdo
        const leftArm = new THREE.Mesh(armGeometry, woodMaterial);
        leftArm.position.set(-1.15, 2.85, 0);
        leftArm.rotation.z = Math.PI / 3;
        leftArm.castShadow = true;
        this.muneco.add(leftArm);

        // Brazo Derecho
        const rightArm = new THREE.Mesh(armGeometry, woodMaterial);
        rightArm.position.set(1.15, 2.85, 0);
        rightArm.rotation.z = -Math.PI / 3;
        rightArm.castShadow = true;
        this.muneco.add(rightArm);
    }

    getObject() {
        return this.muneco;
    }
}