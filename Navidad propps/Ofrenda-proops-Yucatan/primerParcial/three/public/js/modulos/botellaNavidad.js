// ==========================================
// CLASE BOTELLA DE COCA-COLA NAVIDEÑA
// ==========================================
import * as THREE from 'three';

export class botellaNavidad {
    constructor() {
        this.botella = new THREE.Group();

        const matCuerpo = new THREE.MeshStandardMaterial({ 
            color: 0x110301, // Café/negro oscuro sólido
            roughness: 0.3, 
            metalness: 0.2
        });

        const matEtiqueta = new THREE.MeshStandardMaterial({ 
            color: 0xe60000, // Rojo Coca-Cola vibrante
            roughness: 0.3,
            side: THREE.DoubleSide
        });

        const matTapa = new THREE.MeshStandardMaterial({ 
            color: 0xe60000, // Tapa roja característica
            roughness: 0.3,
            metalness: 0.4
        });

        // A) Cuerpo principal de la botella
        const geoBase = new THREE.CylinderGeometry(0.25, 0.32, 1.2, 16);
        const base = new THREE.Mesh(geoBase, matCuerpo);
        base.position.y = 0.6;
        base.castShadow = true;
        base.receiveShadow = true;
        this.botella.add(base);

        // Cuello de la botella
        const geoCuello = new THREE.CylinderGeometry(0.12, 0.2, 0.6, 16);
        const cuello = new THREE.Mesh(geoCuello, matCuerpo);
        cuello.position.y = 1.5;
        cuello.castShadow = true;
        this.botella.add(cuello);

        // B) Etiqueta roja central (radio ajustado para sobresalir del cuerpo)
        const geoEtiqueta = new THREE.CylinderGeometry(0.285, 0.305, 0.45, 16);
        const etiqueta = new THREE.Mesh(geoEtiqueta, matEtiqueta);
        etiqueta.position.y = 0.65;
        this.botella.add(etiqueta);

        // C) Tapa superior roja
        const geoTapa = new THREE.CylinderGeometry(0.13, 0.13, 0.15, 16);
        const tapa = new THREE.Mesh(geoTapa, matTapa);
        tapa.position.y = 1.85;
        this.botella.add(tapa);
    }
}