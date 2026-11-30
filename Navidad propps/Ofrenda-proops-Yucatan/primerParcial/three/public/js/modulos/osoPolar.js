// ==========================================
// CLASE OSO POLAR (Sentado con bufanda roja)
// ==========================================
import * as THREE from 'three';

export class osoPolar {
    constructor() {
        this.oso = new THREE.Group();

        // Materiales
        const matOso = new THREE.MeshStandardMaterial({ 
            color: 0xf5f5f5, 
            roughness: 0.8, 
            metalness: 0.1 
        });

        const matBufanda = new THREE.MeshStandardMaterial({ 
            color: 0xd90429, // Rojo Coca-Cola festivo
            roughness: 0.3 
        });

        const matNegro = new THREE.MeshStandardMaterial({ 
            color: 0x111111, 
            roughness: 0.2 
        });

        // A) Cuerpo principal
        const geoCuerpo = new THREE.SphereGeometry(0.65, 12, 12);
        geoCuerpo.scale(0.9, 1.2, 0.95);
        const cuerpo = new THREE.Mesh(geoCuerpo, matOso);
        cuerpo.position.y = 0.6;
        cuerpo.castShadow = true;
        cuerpo.receiveShadow = true;
        this.oso.add(cuerpo);

        // B) Cabeza
        const geoCabeza = new THREE.SphereGeometry(0.42, 12, 12);
        const cabeza = new THREE.Mesh(geoCabeza, matOso);
        cabeza.position.set(0, 1.35, 0.1);
        cabeza.castShadow = true;
        this.oso.add(cabeza);

        // Trompa negra
        const geoTrompa = new THREE.SphereGeometry(0.16, 10, 10);
        geoTrompa.scale(1.2, 0.7, 1.2);
        const trompa = new THREE.Mesh(geoTrompa, matNegro);
        trompa.position.set(0, 1.3, 0.42);
        this.oso.add(trompa);

        // Nariz
        const geoNariz = new THREE.SphereGeometry(0.04, 8, 8);
        const nariz = new THREE.Mesh(geoNariz, matNegro);
        nariz.position.set(0, 1.34, 0.54);
        this.oso.add(nariz);

        // Ojos negros (ajustados a la superficie exterior de la cabeza)
        const geoOjo = new THREE.SphereGeometry(0.04, 8, 8);
        const ojoIzq = new THREE.Mesh(geoOjo, matNegro);
        ojoIzq.position.set(0.15, 1.48, 0.42);
        this.oso.add(ojoIzq);

        const ojoDer = new THREE.Mesh(geoOjo, matNegro);
        ojoDer.position.set(-0.15, 1.48, 0.42);
        this.oso.add(ojoDer);

        // Orejas
        const geoOreja = new THREE.SphereGeometry(0.08, 8, 8);
        const orejaIzq = new THREE.Mesh(geoOreja, matOso);
        orejaIzq.position.set(0.28, 1.68, -0.05);
        this.oso.add(orejaIzq);

        const orejaDer = new THREE.Mesh(geoOreja, matOso);
        orejaDer.position.set(-0.28, 1.68, -0.05);
        this.oso.add(orejaDer);

        // C) Bufanda roja al cuello (radio ampliado para que envuelva el exterior)
        const geoBufanda = new THREE.CylinderGeometry(0.60, 0.64, 0.2, 16);
        const bufanda = new THREE.Mesh(geoBufanda, matBufanda);
        bufanda.position.set(0, 1.1, 0.05);
        this.oso.add(bufanda);

        // D) Patas traseras (sentado)
        const geoPataTrasera = new THREE.SphereGeometry(0.32, 10, 10);
        geoPataTrasera.scale(1.2, 0.65, 1.4);
        
        const pataIzq = new THREE.Mesh(geoPataTrasera, matOso);
        pataIzq.position.set(0.35, 0.25, 0.35);
        pataIzq.castShadow = true;
        this.oso.add(pataIzq);

        const pataDer = new THREE.Mesh(geoPataTrasera, matOso);
        pataDer.position.set(-0.35, 0.25, 0.35);
        pataDer.castShadow = true;
        this.oso.add(pataDer);

        // E) Brazos delanteros
        const geoPataDelantera = new THREE.CylinderGeometry(0.13, 0.16, 0.55, 8);
        geoPataDelantera.rotateX(Math.PI / 4);

        const brazoIzq = new THREE.Mesh(geoPataDelantera, matOso);
        brazoIzq.position.set(0.4, 0.55, 0.3);
        brazoIzq.castShadow = true;
        this.oso.add(brazoIzq);

        const brazoDer = new THREE.Mesh(geoPataDelantera, matOso);
        brazoDer.position.set(-0.4, 0.55, 0.3);
        brazoDer.castShadow = true;
        this.oso.add(brazoDer);
    }
}