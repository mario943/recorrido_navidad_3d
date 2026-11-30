// ==========================================
// CLASE PINO (Estructura de pino nevado)
// ==========================================
import * as THREE from 'three';

export class pino {
    constructor() {
        this.pino = new THREE.Group();

        // Materiales
        const materialTronco = new THREE.MeshStandardMaterial({ 
            color: 0x5c3a21, 
            roughness: 0.9 
        });
        
        const materialFollaje = new THREE.MeshStandardMaterial({ 
            color: 0x1e3f20, 
            roughness: 0.8 
        });
        
        const materialNieve = new THREE.MeshStandardMaterial({ 
            color: 0xf0f4f8, 
            roughness: 0.7 
        });

        // 1. Tronco del árbol
        const geoTronco = new THREE.CylinderGeometry(0.25, 0.35, 1.2, 8);
        const tronco = new THREE.Mesh(geoTronco, materialTronco);
        tronco.position.y = 0.6;
        tronco.castShadow = true;
        tronco.receiveShadow = true;
        this.pino.add(tronco);

        // 2. Capa inferior de follaje
        const geoCapa1 = new THREE.ConeGeometry(1.5, 1.8, 8);
        const capa1 = new THREE.Mesh(geoCapa1, materialFollaje);
        capa1.position.y = 1.6;
        capa1.castShadow = true;
        capa1.receiveShadow = true;
        this.pino.add(capa1);

        // Nieve en la capa inferior
        const geoNieve1 = new THREE.ConeGeometry(1.52, 0.4, 8);
        const nieve1 = new THREE.Mesh(geoNieve1, materialNieve);
        nieve1.position.y = 2.3;
        this.pino.add(nieve1);

        // 3. Capa media de follaje
        const geoCapa2 = new THREE.ConeGeometry(1.2, 1.5, 8);
        const capa2 = new THREE.Mesh(geoCapa2, materialFollaje);
        capa2.position.y = 2.6;
        capa2.castShadow = true;
        capa2.receiveShadow = true;
        this.pino.add(capa2);

        // Nieve en la capa media
        const geoNieve2 = new THREE.ConeGeometry(1.22, 0.35, 8);
        const nieve2 = new THREE.Mesh(geoNieve2, materialNieve);
        nieve2.position.y = 3.2;
        this.pino.add(nieve2);

        // 4. Capa superior de follaje
        const geoCapa3 = new THREE.ConeGeometry(0.8, 1.2, 8);
        const capa3 = new THREE.Mesh(geoCapa3, materialFollaje);
        capa3.position.y = 3.5;
        capa3.castShadow = true;
        capa3.receiveShadow = true;
        this.pino.add(capa3);

        // Nieve en la punta superior
        const geoNieve3 = new THREE.ConeGeometry(0.82, 0.3, 8);
        const nieve3 = new THREE.Mesh(geoNieve3, materialNieve);
        nieve3.position.y = 4.0;
        this.pino.add(nieve3);
    }
}