import * as THREE from 'three';

export class Pinguino {
    constructor() {
        this.pinguino = new THREE.Group();

        // MATERIALES
        const blackMaterial = new THREE.MeshStandardMaterial({
            color: 0x1D2D44,
            roughness: 0.7
        });

        const whiteMaterial = new THREE.MeshStandardMaterial({
            color: 0xF8F9FA,
            roughness: 0.6
        });

        const orangeMaterial = new THREE.MeshStandardMaterial({
            color: 0xFF9F1C,
            roughness: 0.5
        });

        const eyeWhiteMaterial = new THREE.MeshStandardMaterial({
            color: 0xFFFFFF,
            roughness: 0.2
        });

        const pupilMaterial = new THREE.MeshStandardMaterial({
            color: 0x000000,
            roughness: 0.1
        });

        // =========================
        // CUERPO
        // =========================
        const bodyGeometry = new THREE.CylinderGeometry(0.65, 0.85, 2.2, 24);
        const body = new THREE.Mesh(bodyGeometry, blackMaterial);
        body.position.y = 1.3;
        body.castShadow = true;
        body.receiveShadow = true;
        this.pinguino.add(body);

        // =========================
        // BARRIGA (BLANCA)
        // =========================
        const bellyGeometry = new THREE.CylinderGeometry(0.55, 0.75, 1.9, 24);
        const belly = new THREE.Mesh(bellyGeometry, whiteMaterial);
        belly.position.set(0, 1.25, 0.16);
        belly.castShadow = true;
        belly.receiveShadow = true;
        this.pinguino.add(belly);

        // =========================
        // CABEZA
        // =========================
        const headGeometry = new THREE.SphereGeometry(0.68, 24, 24);
        const head = new THREE.Mesh(headGeometry, blackMaterial);
        head.position.set(0, 2.65, 0);
        head.castShadow = true;
        head.receiveShadow = true;
        this.pinguino.add(head);

        // =========================
        // PICO
        // =========================
        const beakGeometry = new THREE.ConeGeometry(0.22, 0.6, 16);
        const beak = new THREE.Mesh(beakGeometry, orangeMaterial);
        beak.position.set(0, 2.55, 0.8);
        beak.rotation.x = Math.PI / 2;
        beak.castShadow = true;
        beak.receiveShadow = true;
        this.pinguino.add(beak);

        // =========================
        // OJOS
        // =========================
        const eyeGeometry = new THREE.SphereGeometry(0.14, 16, 16);
        const pupilGeometry = new THREE.SphereGeometry(0.07, 16, 16);

        // Ojo Izquierdo
        const leftEye = new THREE.Mesh(eyeGeometry, eyeWhiteMaterial);
        leftEye.position.set(-0.26, 2.8, 0.56);
        this.pinguino.add(leftEye);

        const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        leftPupil.position.set(-0.26, 2.8, 0.67);
        this.pinguino.add(leftPupil);

        // Ojo Derecho
        const rightEye = new THREE.Mesh(eyeGeometry, eyeWhiteMaterial);
        rightEye.position.set(0.26, 2.8, 0.56);
        this.pinguino.add(rightEye);

        const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        rightPupil.position.set(0.26, 2.8, 0.67);
        this.pinguino.add(rightPupil);

        // =========================
        // ALETAS (ALAS)
        // =========================
        const wingGeometry = new THREE.BoxGeometry(0.2, 1.4, 0.45);

        // Aleta Izquierda
        const leftWing = new THREE.Mesh(wingGeometry, blackMaterial);
        leftWing.position.set(-0.88, 1.5, 0);
        leftWing.rotation.z = 0.25;
        leftWing.castShadow = true;
        leftWing.receiveShadow = true;
        this.pinguino.add(leftWing);

        // Aleta Derecha
        const rightWing = new THREE.Mesh(wingGeometry, blackMaterial);
        rightWing.position.set(0.88, 1.5, 0);
        rightWing.rotation.z = -0.25;
        rightWing.castShadow = true;
        rightWing.receiveShadow = true;
        this.pinguino.add(rightWing);

        // =========================
        // PATAS
        // =========================
        const footGeometry = new THREE.BoxGeometry(0.45, 0.18, 0.75);

        // Pata Izquierda
        const leftFoot = new THREE.Mesh(footGeometry, orangeMaterial);
        leftFoot.position.set(-0.35, 0.09, 0.25);
        leftFoot.castShadow = true;
        leftFoot.receiveShadow = true;
        this.pinguino.add(leftFoot);

        // Pata Derecha
        const rightFoot = new THREE.Mesh(footGeometry, orangeMaterial);
        rightFoot.position.set(0.35, 0.09, 0.25);
        rightFoot.castShadow = true;
        rightFoot.receiveShadow = true;
        this.pinguino.add(rightFoot);

        // =========================
        // COLA
        // =========================
        const tailGeometry = new THREE.ConeGeometry(0.25, 0.5, 16);
        const tail = new THREE.Mesh(tailGeometry, blackMaterial);
        tail.position.set(0, 0.4, -0.8);
        tail.rotation.x = -Math.PI / 3;
        tail.castShadow = true;
        tail.receiveShadow = true;
        this.pinguino.add(tail);
    }

    getObject() {
        return this.pinguino;
    }
}