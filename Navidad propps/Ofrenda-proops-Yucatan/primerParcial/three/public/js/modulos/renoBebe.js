import * as THREE from 'three';

export class renoBebe {
    constructor() {
        this.reno = new THREE.Group();

        // Materiales con la misma estética suave y limpia del oso polar
        const matReno = new THREE.MeshStandardMaterial({
            color: 0xa6683c, // Marrón cálido suave
            roughness: 0.75,
            metalness: 0.05
        });

        const matClaro = new THREE.MeshStandardMaterial({
            color: 0xd9a77a, // Hocico, pecho y colita más claros
            roughness: 0.75,
            metalness: 0.05
        });

        const matBufanda = new THREE.MeshStandardMaterial({
            color: 0xe60000, // Bufanda roja bien visible
            roughness: 0.4
        });

        const matNegro = new THREE.MeshStandardMaterial({
            color: 0x111111, // Ojitos
            roughness: 0.2
        });

        const matNarizRoja = new THREE.MeshStandardMaterial({
            color: 0xff1e1e, // Naricita roja
            roughness: 0.25
        });

        const matCuernos = new THREE.MeshStandardMaterial({
            color: 0x6f4222,
            roughness: 0.7
        });

        // 1. Cuerpo horizontal auténtico de reno en 4 patas
        const geoCuerpo = new THREE.SphereGeometry(0.38, 12, 12);
        geoCuerpo.scale(0.85, 0.85, 1.45);
        const cuerpo = new THREE.Mesh(geoCuerpo, matReno);
        cuerpo.position.set(0, 0.56, 0);
        cuerpo.castShadow = true;
        cuerpo.receiveShadow = true;
        this.reno.add(cuerpo);

        // Pecho claro frontal
        const geoPecho = new THREE.SphereGeometry(0.24, 10, 10);
        geoPecho.scale(0.85, 0.95, 0.65);
        const pecho = new THREE.Mesh(geoPecho, matClaro);
        pecho.position.set(0, 0.55, 0.44);
        this.reno.add(pecho);

        // 2. Cuello inclinado hacia adelante y arriba
        const geoCuello = new THREE.CylinderGeometry(0.14, 0.21, 0.36, 10);
        const cuello = new THREE.Mesh(geoCuello, matReno);
        cuello.position.set(0, 0.82, 0.38);
        cuello.rotation.x = 0.45;
        cuello.castShadow = true;
        this.reno.add(cuello);

        // Bufanda roja más notoria alrededor del cuello + colita de bufanda
        const geoBufanda = new THREE.CylinderGeometry(0.24, 0.28, 0.16, 16);
        const bufanda = new THREE.Mesh(geoBufanda, matBufanda);
        bufanda.position.set(0, 0.75, 0.34);
        bufanda.rotation.x = 0.45;
        bufanda.castShadow = true;
        this.reno.add(bufanda);

        const geoPuntaBufanda = new THREE.BoxGeometry(0.11, 0.26, 0.04);
        const puntaBufanda = new THREE.Mesh(geoPuntaBufanda, matBufanda);
        puntaBufanda.position.set(0.12, 0.62, 0.52);
        puntaBufanda.rotation.set(0.2, 0.2, -0.25);
        puntaBufanda.castShadow = true;
        this.reno.add(puntaBufanda);

        // 3. Cabeza en posición natural hacia adelante
        const geoCabeza = new THREE.SphereGeometry(0.29, 12, 12);
        geoCabeza.scale(0.95, 0.92, 1.1);
        const cabeza = new THREE.Mesh(geoCabeza, matReno);
        cabeza.position.set(0, 1.04, 0.52);
        cabeza.castShadow = true;
        this.reno.add(cabeza);

        // Hocico suave al frente
        const geoHocico = new THREE.SphereGeometry(0.135, 10, 10);
        geoHocico.scale(1.08, 0.8, 1.1);
        const hocico = new THREE.Mesh(geoHocico, matClaro);
        hocico.position.set(0, 0.97, 0.78);
        this.reno.add(hocico);

        // Naricita roja
        const geoNariz = new THREE.SphereGeometry(0.046, 8, 8);
        const nariz = new THREE.Mesh(geoNariz, matNarizRoja);
        nariz.position.set(0, 1.01, 0.9);
        this.reno.add(nariz);

        // Ojitos negros bien visibles y salidos al frente de la cabeza
        const geoOjo = new THREE.SphereGeometry(0.046, 10, 10);
        const ojoIzq = new THREE.Mesh(geoOjo, matNegro);
        ojoIzq.position.set(0.15, 1.1, 0.77);
        this.reno.add(ojoIzq);

        const ojoDer = new THREE.Mesh(geoOjo, matNegro);
        ojoDer.position.set(-0.15, 1.1, 0.77);
        this.reno.add(ojoDer);

        // Orejas laterales
        const geoOreja = new THREE.SphereGeometry(0.08, 8, 8);
        geoOreja.scale(1.3, 0.6, 0.45);

        const orejaIzq = new THREE.Mesh(geoOreja, matReno);
        orejaIzq.position.set(0.25, 1.14, 0.46);
        orejaIzq.rotation.z = -0.35;
        this.reno.add(orejaIzq);

        const orejaDer = new THREE.Mesh(geoOreja, matReno);
        orejaDer.position.set(-0.25, 1.14, 0.46);
        orejaDer.rotation.z = 0.35;
        this.reno.add(orejaDer);

        // Cornamenta pequeña de reno bebé
        const geoAsta = new THREE.CylinderGeometry(0.022, 0.032, 0.22, 8);
        const geoRama = new THREE.CylinderGeometry(0.018, 0.022, 0.11, 8);

        const astaIzq = new THREE.Mesh(geoAsta, matCuernos);
        astaIzq.position.set(0.11, 1.36, 0.46);
        astaIzq.rotation.z = -0.22;
        this.reno.add(astaIzq);

        const ramaIzq = new THREE.Mesh(geoRama, matCuernos);
        ramaIzq.position.set(0.17, 1.42, 0.47);
        ramaIzq.rotation.z = -0.75;
        this.reno.add(ramaIzq);

        const astaDer = new THREE.Mesh(geoAsta, matCuernos);
        astaDer.position.set(-0.11, 1.36, 0.46);
        astaDer.rotation.z = 0.22;
        this.reno.add(astaDer);

        const ramaDer = new THREE.Mesh(geoRama, matCuernos);
        ramaDer.position.set(-0.17, 1.42, 0.47);
        ramaDer.rotation.z = 0.75;
        this.reno.add(ramaDer);

        // 4. Cuatro patas apoyadas en el suelo
        const geoPata = new THREE.CylinderGeometry(0.065, 0.075, 0.42, 8);

        // Delanteras
        const pataDelIzq = new THREE.Mesh(geoPata, matReno);
        pataDelIzq.position.set(0.17, 0.21, 0.36);
        pataDelIzq.castShadow = true;
        this.reno.add(pataDelIzq);

        const pataDelDer = new THREE.Mesh(geoPata, matReno);
        pataDelDer.position.set(-0.17, 0.21, 0.36);
        pataDelDer.castShadow = true;
        this.reno.add(pataDelDer);

        // Traseras
        const pataTrasIzq = new THREE.Mesh(geoPata, matReno);
        pataTrasIzq.position.set(0.17, 0.21, -0.36);
        pataTrasIzq.castShadow = true;
        this.reno.add(pataTrasIzq);

        const pataTrasDer = new THREE.Mesh(geoPata, matReno);
        pataTrasDer.position.set(-0.17, 0.21, -0.36);
        pataTrasDer.castShadow = true;
        this.reno.add(pataTrasDer);

        // Colita esponjosa atrás
        const geoCola = new THREE.SphereGeometry(0.075, 8, 8);
        const cola = new THREE.Mesh(geoCola, matClaro);
        cola.position.set(0, 0.64, -0.56);
        this.reno.add(cola);
    }


    getObject() {
        return this.casa;
    }
}