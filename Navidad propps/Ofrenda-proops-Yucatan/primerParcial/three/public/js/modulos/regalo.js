// ==========================================
// CLASE REGALO (Caja de regalo con listón y moño)
// ==========================================
import * as THREE from 'three';

export class regalo {
    constructor() {
        this.regalo = new THREE.Group();

        // Colores festivos variados para las cajas
        const coloresCaja = [0xd62828, 0x2a9d8f, 0xe9c46a, 0x1d3557, 0xe76f51];
        const colorElegido = coloresCaja[Math.floor(Math.random() * coloresCaja.length)];

        const matCaja = new THREE.MeshStandardMaterial({ 
            color: colorElegido, 
            roughness: 0.4,
            metalness: 0.1
        });
        
        const matLazo = new THREE.MeshStandardMaterial({ 
            color: 0xf8f9fa, // Listón blanco brillante / dorado
            roughness: 0.3,
            metalness: 0.3
        });

        // A) Caja principal
        const geoCaja = new THREE.BoxGeometry(0.9, 0.9, 0.9);
        const caja = new THREE.Mesh(geoCaja, matCaja);
        caja.position.y = 0.45;
        caja.castShadow = true;
        caja.receiveShadow = true;
        this.regalo.add(caja);

        // B) Cintas del listón (cruzadas)
        const geoLazo1 = new THREE.BoxGeometry(0.92, 0.92, 0.2);
        const lazo1 = new THREE.Mesh(geoLazo1, matLazo);
        lazo1.position.y = 0.45;
        this.regalo.add(lazo1);

        const geoLazo2 = new THREE.BoxGeometry(0.2, 0.92, 0.92);
        const lazo2 = new THREE.Mesh(geoLazo2, matLazo);
        lazo2.position.y = 0.45;
        this.regalo.add(lazo2);

        // C) Moño superior
        const geoMono = new THREE.SphereGeometry(0.25, 8, 8);
        geoMono.scale(1.5, 0.6, 1.5);
        const mono = new THREE.Mesh(geoMono, matLazo);
        mono.position.y = 0.95;
        this.regalo.add(mono);
    }
}