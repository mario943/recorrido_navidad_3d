// ==========================================
// CLASE BASTÓN DE CARAMELO (Con franjas rojas y blancas)
// ==========================================
import * as THREE from 'three';

export class bastonCaramelo {
    constructor() {
        this.baston = new THREE.Group();

        // Materiales
        const matBlanco = new THREE.MeshStandardMaterial({ 
            color: 0xffffff, 
            roughness: 0.2, 
            metalness: 0.1 
        });

        const matRojo = new THREE.MeshStandardMaterial({ 
            color: 0xe60000, // Rojo caramelo vibrante
            roughness: 0.2, 
            metalness: 0.1 
        });

        const radio = 0.08;

        // A) Tallo recto principal
        const geoTallo = new THREE.CylinderGeometry(radio, radio, 1.2, 12);
        const tallo = new THREE.Mesh(geoTallo, matBlanco);
        tallo.position.y = 0.6;
        tallo.castShadow = true;
        tallo.receiveShadow = true;
        this.baston.add(tallo);

        // Franjas rojas en el tallo recto
        const geoFranja = new THREE.CylinderGeometry(radio + 0.004, radio + 0.004, 0.14, 12);
        const alturasFranjas = [0.22, 0.55, 0.88];
        
        alturasFranjas.forEach(y => {
            const franja = new THREE.Mesh(geoFranja, matRojo);
            franja.position.y = y;
            this.baston.add(franja);
        });

        // B) Gancho curvo superior (Torus de medio círculo)
        const radioCurva = 0.22;
        const geoGancho = new THREE.TorusGeometry(radioCurva, radio, 12, 16, Math.PI);
        const gancho = new THREE.Mesh(geoGancho, matBlanco);
        gancho.position.set(radioCurva, 1.2, 0);
        gancho.castShadow = true;
        this.baston.add(gancho);

        // Franjas rojas en el gancho curvo
        const geoFranjaCurva = new THREE.TorusGeometry(radioCurva, radio + 0.004, 12, 8, 0.45);
        
        const franjaCurva1 = new THREE.Mesh(geoFranjaCurva, matRojo);
        franjaCurva1.position.set(radioCurva, 1.2, 0);
        franjaCurva1.rotation.z = 0.4;
        this.baston.add(franjaCurva1);

        const franjaCurva2 = new THREE.Mesh(geoFranjaCurva, matRojo);
        franjaCurva2.position.set(radioCurva, 1.2, 0);
        franjaCurva2.rotation.z = 1.6;
        this.baston.add(franjaCurva2);

        const franjaCurva3 = new THREE.Mesh(geoFranjaCurva, matRojo);
        franjaCurva3.position.set(radioCurva, 1.2, 0);
        franjaCurva3.rotation.z = 2.6;
        this.baston.add(franjaCurva3);
    }

    getObject() {
        return this.pinguino;
    }
}