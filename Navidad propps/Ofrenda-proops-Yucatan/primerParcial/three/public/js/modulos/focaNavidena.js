import * as THREE from 'three';

export class focaNavidena {
    constructor() {
        this.foca = new THREE.Group();

        // Misma estética suave y limpia del oso y el reno
        const matFoca = new THREE.MeshStandardMaterial({
            color: 0x9aa8b8, // Gris azulado suave invernal
            roughness: 0.72,
            metalness: 0.05
        });

        const matPanza = new THREE.MeshStandardMaterial({
            color: 0xdce4ec, // Tonito claro en panza y hocico
            roughness: 0.75,
            metalness: 0.05
        });

        const matNegro = new THREE.MeshStandardMaterial({
            color: 0x111111, // Ojitos y naricita
            roughness: 0.2
        });

        const matGorroRojo = new THREE.MeshStandardMaterial({
            color: 0xd90429, // Rojo navideño del gorro
            roughness: 0.4
        });

        const matBlancoGorro = new THREE.MeshStandardMaterial({
            color: 0xffffff, // Borde y pompón del gorro
            roughness: 0.8
        });

        // 1. Cuerpo rechoncho y suave apoyado en la nieve
        const geoCuerpo = new THREE.SphereGeometry(0.42, 14, 14);
        geoCuerpo.scale(0.95, 0.85, 1.35);
        const cuerpo = new THREE.Mesh(geoCuerpo, matFoca);
        cuerpo.position.set(0, 0.36, -0.05);
        cuerpo.castShadow = true;
        cuerpo.receiveShadow = true;
        this.foca.add(cuerpo);

        // Panza clara frontal/inferior
        const geoPanza = new THREE.SphereGeometry(0.28, 12, 12);
        geoPanza.scale(0.9, 0.75, 1.05);
        const panza = new THREE.Mesh(geoPanza, matPanza);
        panza.position.set(0, 0.27, 0.16);
        this.foca.add(panza);

        // Cola / aleta trasera
        const geoCola = new THREE.SphereGeometry(0.22, 10, 10);
        geoCola.scale(1.2, 0.35, 1.1);
        const cola = new THREE.Mesh(geoCola, matFoca);
        cola.position.set(0, 0.22, -0.58);
        cola.castShadow = true;
        this.foca.add(cola);

        // 2. Aletas laterales
        const geoAleta = new THREE.SphereGeometry(0.2, 10, 10);
        geoAleta.scale(1.3, 0.25, 0.75);

        const aletaIzq = new THREE.Mesh(geoAleta, matFoca);
        aletaIzq.position.set(0.42, 0.24, 0.14);
        aletaIzq.rotation.set(0.15, 0.35, -0.2);
        aletaIzq.castShadow = true;
        this.foca.add(aletaIzq);

        const aletaDer = new THREE.Mesh(geoAleta, matFoca);
        aletaDer.position.set(-0.42, 0.24, 0.14);
        aletaDer.rotation.set(0.15, -0.35, 0.2);
        aletaDer.castShadow = true;
        this.foca.add(aletaDer);

        // 3. Cabeza redonda y tierna
        const geoCabeza = new THREE.SphereGeometry(0.32, 14, 14);
        geoCabeza.scale(1.02, 0.95, 1.05);
        const cabeza = new THREE.Mesh(geoCabeza, matFoca);
        cabeza.position.set(0, 0.76, 0.22);
        cabeza.castShadow = true;
        this.foca.add(cabeza);

        // Hocico suave al frente
        const geoHocico = new THREE.SphereGeometry(0.14, 10, 10);
        geoHocico.scale(1.15, 0.8, 1.05);
        const hocico = new THREE.Mesh(geoHocico, matPanza);
        hocico.position.set(0, 0.7, 0.5);
        this.foca.add(hocico);

        // Naricita negra
        const geoNariz = new THREE.SphereGeometry(0.045, 8, 8);
        const nariz = new THREE.Mesh(geoNariz, matNegro);
        nariz.position.set(0, 0.74, 0.62);
        this.foca.add(nariz);

        // Ojitos negros bien visibles
        const geoOjo = new THREE.SphereGeometry(0.042, 10, 10);
        const ojoIzq = new THREE.Mesh(geoOjo, matNegro);
        ojoIzq.position.set(0.14, 0.82, 0.48);
        this.foca.add(ojoIzq);

        const ojoDer = new THREE.Mesh(geoOjo, matNegro);
        ojoDer.position.set(-0.14, 0.82, 0.48);
        this.foca.add(ojoDer);

        // 4. Gorro navideño (en lugar de bufanda)
        const geoBordeGorro = new THREE.CylinderGeometry(0.24, 0.25, 0.09, 16);
        const bordeGorro = new THREE.Mesh(geoBordeGorro, matBlancoGorro);
        bordeGorro.position.set(0, 1.02, 0.2);
        bordeGorro.rotation.x = -0.15;
        bordeGorro.castShadow = true;
        this.foca.add(bordeGorro);

        const geoConoGorro = new THREE.ConeGeometry(0.23, 0.36, 16);
        const conoGorro = new THREE.Mesh(geoConoGorro, matGorroRojo);
        conoGorro.position.set(0, 1.22, 0.16);
        conoGorro.rotation.x = -0.32;
        conoGorro.castShadow = true;
        this.foca.add(conoGorro);

        const geoPompon = new THREE.SphereGeometry(0.065, 10, 10);
        const pompon = new THREE.Mesh(geoPompon, matBlancoGorro);
        pompon.position.set(0, 1.38, 0.04);
        pompon.castShadow = true;
        this.foca.add(pompon);
    }

    getObject() {
        return this.casa;
    }
}