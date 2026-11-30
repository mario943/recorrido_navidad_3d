import * as THREE from 'three';

export class copoDestellante {
    constructor() {
        this.copo = new THREE.Group();

        this.material = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0xdbeeff,
            emissiveIntensity: 1.35,
            roughness: 0.2,
            metalness: 0.3
        });

        // Estrella/copo geométrico pequeño con destello
        const geoCentro = new THREE.OctahedronGeometry(0.11, 0);
        const centro = new THREE.Mesh(geoCentro, this.material);
        this.copo.add(centro);

        const geoBrazo = new THREE.CylinderGeometry(0.02, 0.02, 0.32, 6);

        const brazo1 = new THREE.Mesh(geoBrazo, this.material);
        this.copo.add(brazo1);

        const brazo2 = new THREE.Mesh(geoBrazo, this.material);
        brazo2.rotation.z = Math.PI / 2;
        this.copo.add(brazo2);

        const brazo3 = new THREE.Mesh(geoBrazo, this.material);
        brazo3.rotation.x = Math.PI / 2;
        this.copo.add(brazo3);

        this.fase = Math.random() * Math.PI * 2;
    }

    actualizar(tiempo) {
        const pulso = 0.85 + 0.45 * Math.sin(tiempo * 3 + this.fase);
        this.material.emissiveIntensity = pulso;
        this.copo.rotation.y += 0.015;
    }

    getObject() {
        return this.casa;
    }
}