// ==========================================
// CLASE ÁRBOL DE NAVIDAD (Grande, con esferas y estrella)
// ==========================================
import * as THREE from 'three';

export class arbolNavideno {
    constructor() {
        this.arbol = new THREE.Group();

        // Materiales
        const materialTronco = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
        const materialFollaje = new THREE.MeshStandardMaterial({ color: 0x1b4d2e, roughness: 0.8 });
        const materialNieve = new THREE.MeshStandardMaterial({ color: 0xf0f4f8, roughness: 0.7 });
        
        // Materiales de decoración
        const materialEstrella = new THREE.MeshStandardMaterial({ 
            color: 0xffd700, 
            emissive: 0xffaa00, 
            emissiveIntensity: 0.6,
            roughness: 0.2, 
            metalness: 0.8 
        });
        
        const materialEsfera = new THREE.MeshStandardMaterial({ 
            color: 0xd90429, 
            roughness: 0.2, 
            metalness: 0.7 
        });

        // 1. Tronco del árbol
        const geoTronco = new THREE.CylinderGeometry(0.35, 0.45, 1.6, 8);
        const tronco = new THREE.Mesh(geoTronco, materialTronco);
        tronco.position.y = 0.8;
        tronco.castShadow = true;
        tronco.receiveShadow = true;
        this.arbol.add(tronco);

        // 2. Capa inferior de follaje
        const geoCapa1 = new THREE.ConeGeometry(2.2, 2.2, 8);
        const capa1 = new THREE.Mesh(geoCapa1, materialFollaje);
        capa1.position.y = 2.0;
        capa1.castShadow = true;
        capa1.receiveShadow = true;
        this.arbol.add(capa1);

        const geoNieve1 = new THREE.ConeGeometry(2.22, 0.45, 8);
        const nieve1 = new THREE.Mesh(geoNieve1, materialNieve);
        nieve1.position.y = 2.9;
        this.arbol.add(nieve1);

        // 3. Capa media de follaje
        const geoCapa2 = new THREE.ConeGeometry(1.7, 1.8, 8);
        const capa2 = new THREE.Mesh(geoCapa2, materialFollaje);
        capa2.position.y = 3.2;
        capa2.castShadow = true;
        capa2.receiveShadow = true;
        this.arbol.add(capa2);

        const geoNieve2 = new THREE.ConeGeometry(1.72, 0.4, 8);
        const nieve2 = new THREE.Mesh(geoNieve2, materialNieve);
        nieve2.position.y = 3.9;
        this.arbol.add(nieve2);

        // 4. Capa superior de follaje
        const geoCapa3 = new THREE.ConeGeometry(1.2, 1.5, 8);
        const capa3 = new THREE.Mesh(geoCapa3, materialFollaje);
        capa3.position.y = 4.3;
        capa3.castShadow = true;
        capa3.receiveShadow = true;
        this.arbol.add(capa3);

        const geoNieve3 = new THREE.ConeGeometry(1.22, 0.35, 8);
        const nieve3 = new THREE.Mesh(geoNieve3, materialNieve);
        nieve3.position.y = 4.9;
        this.arbol.add(nieve3);

        // 5. Estrella en la punta
        const geoEstrella = new THREE.OctahedronGeometry(0.4, 0);
        const estrella = new THREE.Mesh(geoEstrella, materialEstrella);
        estrella.position.y = 5.4;
        this.arbol.add(estrella);

        // 6. Esferas rojas decorativas repartidas por las capas
        const geoEsfera = new THREE.SphereGeometry(0.18, 12, 12);
        
        // Posiciones estratégicas para las esferas alrededor de las capas
        const posicionesEsferas = [
            // Capa inferior
            { x: 1.3, y: 1.8, z: 0.8 }, { x: -1.2, y: 1.9, z: -0.9 },
            { x: 0.5, y: 1.7, z: 1.4 }, { x: -0.8, y: 2.1, z: 1.1 },
            { x: 0.2, y: 1.8, z: -1.5 }, { x: 1.4, y: 2.0, z: -0.5 },
            // Capa media
            { x: 0.9, y: 3.0, z: 0.7 }, { x: -1.0, y: 3.1, z: -0.4 },
            { x: -0.5, y: 2.9, z: 1.0 }, { x: 0.8, y: 3.2, z: -0.9 },
            // Capa superior
            { x: 0.6, y: 4.1, z: 0.5 }, { x: -0.5, y: 4.2, z: -0.5 },
            { x: -0.4, y: 4.0, z: 0.6 }
        ];

        posicionesEsferas.forEach(pos => {
            const esfera = new THREE.Mesh(geoEsfera, materialEsfera);
            esfera.position.set(pos.x, pos.y, pos.z);
            esfera.castShadow = true;
            this.arbol.add(esfera);
        });
    }
}