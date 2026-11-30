import * as THREE from 'three';

export class casa {
    constructor() {
        this.casa = new THREE.Group();

        // Materiales sencillos y con tonos limpios
        const matMuro = new THREE.MeshStandardMaterial({
            color: 0xa46b3e, // Café madera más claro y cálido
            roughness: 0.85,
            metalness: 0.05
        });

        const matTechoNieve = new THREE.MeshStandardMaterial({
            color: 0xf5f8fb, // Techo blanco con sensación de nieve directa
            roughness: 0.65,
            metalness: 0.05
        });

        const matVentana = new THREE.MeshStandardMaterial({
            color: 0xffd166,
            emissive: 0xffb703,
            emissiveIntensity: 0.45,
            roughness: 0.3
        });

        const matPuerta = new THREE.MeshStandardMaterial({
            color: 0x6f4222, // Madera un poco más oscura que el muro para contraste
            roughness: 0.8
        });

        // 1. Cuerpo principal de la cabaña
        const geoMuro = new THREE.BoxGeometry(2.6, 1.8, 2.2);
        const muro = new THREE.Mesh(geoMuro, matMuro);
        muro.position.y = 0.9;
        muro.castShadow = true;
        muro.receiveShadow = true;
        this.casa.add(muro);

        // 2. Techo blanco directo (sin capa extra encima)
        const geoTecho = new THREE.ConeGeometry(2.28, 1.35, 4);
        const techo = new THREE.Mesh(geoTecho, matTechoNieve);
        techo.position.y = 2.45;
        techo.rotation.y = Math.PI / 4;
        techo.castShadow = true;
        techo.receiveShadow = true;
        this.casa.add(techo);

        // 3. Chimenea sencilla con remate blanco
        const geoChimenea = new THREE.BoxGeometry(0.45, 1.1, 0.45);
        const chimenea = new THREE.Mesh(geoChimenea, matMuro);
        chimenea.position.set(0.7, 2.55, -0.4);
        chimenea.castShadow = true;
        this.casa.add(chimenea);

        const geoTopeChimenea = new THREE.BoxGeometry(0.52, 0.14, 0.52);
        const topeChimenea = new THREE.Mesh(geoTopeChimenea, matTechoNieve);
        topeChimenea.position.set(0.7, 3.12, -0.4);
        this.casa.add(topeChimenea);

        // 4. Puerta frontal
        const geoPuerta = new THREE.BoxGeometry(0.55, 1.05, 0.12);
        const puerta = new THREE.Mesh(geoPuerta, matPuerta);
        puerta.position.set(-0.45, 0.52, 1.12);
        this.casa.add(puerta);

        // 5. Ventana iluminada al frente
        const geoVentana = new THREE.BoxGeometry(0.6, 0.55, 0.12);
        const ventana = new THREE.Mesh(geoVentana, matVentana);
        ventana.position.set(0.55, 0.95, 1.12);
        this.casa.add(ventana);

        // Pequeño detalle de nieve en la base frontal
        const geoNieveBase = new THREE.SphereGeometry(0.55, 12, 10);
        geoNieveBase.scale(1.4, 0.35, 1.1);
        const nieveBase = new THREE.Mesh(geoNieveBase, matTechoNieve);
        nieveBase.position.set(0.8, 0.1, 1.25);
        nieveBase.receiveShadow = true;
        this.casa.add(nieveBase);
    }

    getObject() {
        return this.casa;
    }
}