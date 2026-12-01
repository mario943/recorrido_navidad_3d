import * as THREE from 'three';
import { PointerLockControls } from 'PointerLockControls';
import { pino } from 'pino';
import { regalo } from 'regalo';
import { arbolNavideno } from 'arbolNavideño';
import { botellaNavidad } from 'botellaNavidad';
import { osoPolar } from 'osoPolar';
import { MunecoNieve } from 'MunecoNieve';
import { Pinguino } from 'Pinguino';
import { bastonCaramelo } from 'bastonCaramelo';
import { casa } from 'casa';
import { renoBebe } from 'renoBebe';
import { focaNavidena } from 'focaNavidena';


// ==========================================
// CONFIGURACIÓN DE ESCENA Y CÁMARA
// ==========================================
// Color del cielo oscuro / noche tétrica
// ==========================================
// 1. ESCENA, CÁMARA Y RENDERER (Tema Navideño)
// ==========================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87a8c4);

const cargadorTextura = new THREE.TextureLoader();
cargadorTextura.load('./fondoNavidad.jpg', (texturaCielo) => {
    texturaCielo.mapping = THREE.EquirectangularReflectionMapping;
    texturaCielo.colorSpace = THREE.SRGBColorSpace;
    scene.background = texturaCielo;
});


const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 12);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// ==========================================
// POINTER LOCK CONTROLS (Altura más alta + límites del plano nevado)
// ==========================================
const ALTURA_CAMARA = 2.8; // Más alta que 1.7 para evitar sensación de vista baja
const LIMITE_X = 11.2;    // Plano de ancho 24 (-12 a 12) con margen
const LIMITE_Z_MIN = -35.2; // Plano de largo 48 centrado en z = -12 (-36 a 12)
const LIMITE_Z_MAX = 11.2;

const controls = new PointerLockControls(camera, renderer.domElement);
camera.position.set(0, ALTURA_CAMARA, 11.0);

renderer.domElement.addEventListener('click', () => {
    controls.lock();
});

const movimiento = {
    adelante: false,
    atras: false,
    izquierda: false,
    derecha: false
};

document.addEventListener('keydown', (event) => {
    switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
            movimiento.adelante = true;
            break;
        case 'KeyS':
        case 'ArrowDown':
            movimiento.atras = true;
            break;
        case 'KeyA':
        case 'ArrowLeft':
            movimiento.izquierda = true;
            break;
        case 'KeyD':
        case 'ArrowRight':
            movimiento.derecha = true;
            break;
    }
});

document.addEventListener('keyup', (event) => {
    switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
            movimiento.adelante = false;
            break;
        case 'KeyS':
        case 'ArrowDown':
            movimiento.atras = false;
            break;
        case 'KeyA':
        case 'ArrowLeft':
            movimiento.izquierda = false;
            break;
        case 'KeyD':
        case 'ArrowRight':
            movimiento.derecha = false;
            break;
    }
});

const clock = new THREE.Clock();
const velocidad = 6.5;
const direccion = new THREE.Vector3();
const avanceLateral = new THREE.Vector3();

function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    if (controls.isLocked) {
        camera.getWorldDirection(direccion);
        direccion.y = 0;
        if (direccion.lengthSq() > 0) {
            direccion.normalize();
        }

        avanceLateral.crossVectors(direccion, camera.up);
        if (avanceLateral.lengthSq() > 0) {
            avanceLateral.normalize();
        }

        const paso = velocidad * delta;

        if (movimiento.adelante) {
            camera.position.addScaledVector(direccion, paso);
        }
        if (movimiento.atras) {
            camera.position.addScaledVector(direccion, -paso);
        }
        if (movimiento.derecha) {
            camera.position.addScaledVector(avanceLateral, paso);
        }
        if (movimiento.izquierda) {
            camera.position.addScaledVector(avanceLateral, -paso);
        }

        // Restringir movimiento dentro de los bordes del piso nevado
        camera.position.x = Math.max(-LIMITE_X, Math.min(LIMITE_X, camera.position.x));
        camera.position.z = Math.max(LIMITE_Z_MIN, Math.min(LIMITE_Z_MAX, camera.position.z));
        camera.position.y = ALTURA_CAMARA;
    }

    
    // ==========================================
// CONTROLES TÁCTILES PARA TELÉFONO / TABLET
// ==========================================
renderer.domElement.style.touchAction = 'none';

const esDispositivoTactil = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
let giroHorizontal = 0;
let giroVertical = 0;
let ultimoToqueX = null;
let ultimoToqueY = null;
let idToqueCamara = null;
let idToqueMover = null;
let moverAdelante = 0;
let moverLateral = 0;
const VELOCIDAD_MOVIL = 4.5;
const SENSIBILIDAD_TACTIL = 0.005;

// Crear joystick táctil en pantalla solo si es táctil (o siempre visible si prefieres)
let baseJoystick = null;
let perillaJoystick = null;
const RADIO_JOYSTICK = 45;

if (esDispositivoTactil) {
    baseJoystick = document.createElement('div');
    baseJoystick.style.cssText = `
        position: fixed; left: 20px; bottom: 20px; width: 100px; height: 100px;
        border-radius: 50%; background: rgba(255, 255, 255, 0.25);
        border: 2px solid rgba(255, 255, 255, 0.65); z-index: 9999; touch-action: none;
    `;

    perillaJoystick = document.createElement('div');
    perillaJoystick.style.cssText = `
        position: absolute; left: 30px; top: 30px; width: 40px; height: 40px;
        border-radius: 50%; background: rgba(255, 255, 255, 0.85); pointer-events: none;
    `;

    baseJoystick.appendChild(perillaJoystick);
    document.body.appendChild(baseJoystick);

    baseJoystick.addEventListener('touchstart', (e) => {
        const t = e.changedTouches[0];
        idToqueMover = t.identifier;
        actualizarJoystick(t.clientX, t.clientY);
    }, { passive: false });

    baseJoystick.addEventListener('touchmove', (e) => {
        e.preventDefault();
        for (const t of e.changedTouches) {
            if (t.identifier === idToqueMover) {
                actualizarJoystick(t.clientX, t.clientY);
            }
        }
    }, { passive: false });

    const soltarJoystick = (e) => {
        for (const t of e.changedTouches) {
            if (t.identifier === idToqueMover) {
                idToqueMover = null;
                moverAdelante = 0;
                moverLateral = 0;
                perillaJoystick.style.left = '30px';
                perillaJoystick.style.top = '30px';
            }
        }
    };
    baseJoystick.addEventListener('touchend', soltarJoystick);
    baseJoystick.addEventListener('touchcancel', soltarJoystick);
}

function actualizarJoystick(clientX, clientY) {
    const rect = baseJoystick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > RADIO_JOYSTICK) {
        dx = (dx / dist) * RADIO_JOYSTICK;
        dy = (dy / dist) * RADIO_JOYSTICK;
    }
    perillaJoystick.style.left = `${50 + dx - 20}px`;
    perillaJoystick.style.top = `${50 + dy - 20}px`;
    moverLateral = dx / RADIO_JOYSTICK;   // -1 izq, +1 der
    moverAdelante = -dy / RADIO_JOYSTICK; // +1 adelante, -1 atrás
}

// Girar cámara arrastrando en la pantalla (fuera del joystick)
renderer.domElement.addEventListener('touchstart', (e) => {
    for (const t of e.changedTouches) {
        if (t.identifier !== idToqueMover && idToqueCamara === null) {
            idToqueCamara = t.identifier;
            ultimoToqueX = t.clientX;
            ultimoToqueY = t.clientY;
        }
    }
}, { passive: true });

renderer.domElement.addEventListener('touchmove', (e) => {
    for (const t of e.changedTouches) {
        if (t.identifier === idToqueCamara) {
            const dx = t.clientX - ultimoToqueX;
            const dy = t.clientY - ultimoToqueY;
            ultimoToqueX = t.clientX;
            ultimoToqueY = t.clientY;

            giroHorizontal -= dx * SENSIBILIDAD_TACTIL;
            giroVertical -= dy * SENSIBILIDAD_TACTIL;
            giroVertical = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, giroVertical));

            // Orden YXZ evita inclinaciones raras al girar izquierda/derecha y arriba/abajo
            camera.rotation.order = 'YXZ';
            camera.rotation.y = giroHorizontal;
            camera.rotation.x = giroVertical;
        }
    }
}, { passive: true });

const soltarCamara = (e) => {
    for (const t of e.changedTouches) {
        if (t.identifier === idToqueCamara) {
            idToqueCamara = null;
        }
    }
};
renderer.domElement.addEventListener('touchend', soltarCamara);
renderer.domElement.addEventListener('touchcancel', soltarCamara);

function actualizarMovimientoTactil(delta) {
    if (moverAdelante === 0 && moverLateral === 0) return;

    const adelante = new THREE.Vector3();
    camera.getWorldDirection(adelante);
    adelante.y = 0;
    if (adelante.lengthSq() > 0) adelante.normalize();

    const derecha = new THREE.Vector3()
        .crossVectors(adelante, camera.up)
        .normalize();

    camera.position.addScaledVector(adelante, moverAdelante * VELOCIDAD_MOVIL * delta);
    camera.position.addScaledVector(derecha, moverLateral * VELOCIDAD_MOVIL * delta);

    actualizarMovimientoTactil(delta);

    // Restringir movimiento dentro de los bordes del piso nevado
    camera.position.x = Math.max(-LIMITE_X, Math.min(LIMITE_X, camera.position.x));
    camera.position.z = Math.max(LIMITE_Z_MIN, Math.min(LIMITE_Z_MAX, camera.position.z));

    // Evitar atravesar obstáculos sólidos
    resolverColisiones(camera.position);

    // Volver a asegurar límites tras el empuje y mantener altura
    camera.position.x = Math.max(-LIMITE_X, Math.min(LIMITE_X, camera.position.x));
    camera.position.z = Math.max(LIMITE_Z_MIN, Math.min(LIMITE_Z_MAX, camera.position.z));
    camera.position.y = ALTURA_CAMARA;



}





    renderer.render(scene, camera);
}

animate();


// ==========================================
// 2. ILUMINACIÓN INVERNAL (Luz de luna fría y destellos cálidos)
// ==========================================
// Luz ambiental azulada muy suave (noche de invierno)
const luzAmbientalInvierno = new THREE.AmbientLight(0x112244, 0.4);
scene.add(luzAmbientalInvierno);

// Luz de luna direccional (genera sombras marcadas y tonos fríos)
const luzLuna = new THREE.DirectionalLight(0xddeeff, 1.2);
luzLuna.position.set(10, 15, 5);
luzLuna.castShadow = true;
luzLuna.shadow.mapSize.width = 2048;
luzLuna.shadow.mapSize.height = 2048;
scene.add(luzLuna);

// ==========================================
// 3. SUELO NEVADO EXTENDIDO CON VOLUMEN Y ONDULACIONES
// ==========================================
const matNieve = new THREE.MeshStandardMaterial({ 
    color: 0xf0f4f8, 
    roughness: 0.8, 
    metalness: 0.1 
});

// Piso extendido hacia atrás hasta casi la orilla trasera (ancho 24, largo 48, centrado en z = -12)
const geoPiso = new THREE.PlaneGeometry(24, 48, 32, 56);
const pisoNevado = new THREE.Mesh(geoPiso, matNieve);
pisoNevado.rotation.x = -Math.PI / 2;
pisoNevado.position.set(0, 0, -12);
pisoNevado.receiveShadow = true;
scene.add(pisoNevado);

// Montículos de nieve con volumen
const geoMonticulo = new THREE.SphereGeometry(2.5, 16, 16);
geoMonticulo.scale(1.5, 0.4, 1.2);

// ==========================================
// INSTANCIAS DE MONTÍCULOS (Perímetro + camino + zona trasera)
// ==========================================

// --- LADO TRASERO ORIGINAL ---
const monticulo1 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo1.position.set(-4.5, 0.2, -6);
monticulo1.scale.set(1.8, 0.35, 1.5);
monticulo1.receiveShadow = true;
monticulo1.castShadow = true;
scene.add(monticulo1);

const monticulo2 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo2.position.set(0, 0.2, -6);
monticulo2.scale.set(2.0, 0.4, 1.6);
monticulo2.receiveShadow = true;
monticulo2.castShadow = true;
scene.add(monticulo2);

const monticulo3 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo3.position.set(4.5, 0.2, -6);
monticulo3.scale.set(1.8, 0.35, 1.5);
monticulo3.receiveShadow = true;
monticulo3.castShadow = true;
scene.add(monticulo3);

// --- MONTÍCULOS DEL CAMINO Y FONDO TRASERO ---
const monticuloExtra1 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra1.position.set(-6.5, 0.2, -11);
monticuloExtra1.scale.set(1.9, 0.4, 1.7);
monticuloExtra1.receiveShadow = true;
monticuloExtra1.castShadow = true;
scene.add(monticuloExtra1);

const monticuloExtra2 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra2.position.set(0, 0.2, -11.5);
monticuloExtra2.scale.set(2.1, 0.35, 1.8);
monticuloExtra2.receiveShadow = true;
monticuloExtra2.castShadow = true;
scene.add(monticuloExtra2);

const monticuloExtra3 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra3.position.set(6.5, 0.2, -11);
monticuloExtra3.scale.set(1.9, 0.4, 1.7);
monticuloExtra3.receiveShadow = true;
monticuloExtra3.castShadow = true;
scene.add(monticuloExtra3);

const monticuloExtra4 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra4.position.set(-6.8, 0.2, -17.5);
monticuloExtra4.scale.set(2.0, 0.4, 1.8);
monticuloExtra4.receiveShadow = true;
monticuloExtra4.castShadow = true;
scene.add(monticuloExtra4);

const monticuloExtra5 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra5.position.set(0, 0.2, -18);
monticuloExtra5.scale.set(2.2, 0.4, 1.9);
monticuloExtra5.receiveShadow = true;
monticuloExtra5.castShadow = true;
scene.add(monticuloExtra5);

const monticuloExtra6 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra6.position.set(6.8, 0.2, -17.5);
monticuloExtra6.scale.set(2.0, 0.4, 1.8);
monticuloExtra6.receiveShadow = true;
monticuloExtra6.castShadow = true;
scene.add(monticuloExtra6);

const monticuloExtra7 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra7.position.set(-7.5, 0.2, -25.5);
monticuloExtra7.scale.set(2.1, 0.45, 2.0);
monticuloExtra7.receiveShadow = true;
monticuloExtra7.castShadow = true;
scene.add(monticuloExtra7);

const monticuloExtra8 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra8.position.set(0, 0.2, -29.5);
monticuloExtra8.scale.set(2.4, 0.45, 2.1);
monticuloExtra8.receiveShadow = true;
monticuloExtra8.castShadow = true;
scene.add(monticuloExtra8);

const monticuloExtra9 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra9.position.set(7.5, 0.2, -25.5);
monticuloExtra9.scale.set(2.1, 0.45, 2.0);
monticuloExtra9.receiveShadow = true;
monticuloExtra9.castShadow = true;
scene.add(monticuloExtra9);

const monticuloExtra10 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra10.position.set(-5.5, 0.2, -32.5);
monticuloExtra10.scale.set(2.2, 0.45, 2.0);
monticuloExtra10.receiveShadow = true;
monticuloExtra10.castShadow = true;
scene.add(monticuloExtra10);

const monticuloExtra11 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra11.position.set(0, 0.2, -34);
monticuloExtra11.scale.set(2.4, 0.5, 2.2);
monticuloExtra11.receiveShadow = true;
monticuloExtra11.castShadow = true;
scene.add(monticuloExtra11);

const monticuloExtra12 = new THREE.Mesh(geoMonticulo, matNieve);
monticuloExtra12.position.set(5.5, 0.2, -32.5);
monticuloExtra12.scale.set(2.2, 0.45, 2.0);
monticuloExtra12.receiveShadow = true;
monticuloExtra12.castShadow = true;
scene.add(monticuloExtra12);

// --- LADO DERECHO ---
const monticulo4 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo4.position.set(6, 0.2, -3);
monticulo4.scale.set(1.5, 0.3, 1.8);
monticulo4.receiveShadow = true;
monticulo4.castShadow = true;
scene.add(monticulo4);

const monticulo5 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo5.position.set(6, 0.2, 0);
monticulo5.scale.set(1.6, 0.35, 2.0);
monticulo5.receiveShadow = true;
monticulo5.castShadow = true;
scene.add(monticulo5);

const monticulo6 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo6.position.set(6, 0.2, 3);
monticulo6.scale.set(1.5, 0.3, 1.8);
monticulo6.receiveShadow = true;
monticulo6.castShadow = true;
scene.add(monticulo6);

// --- LADO FRONTAL ---
const monticulo7 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo7.position.set(4, 0.2, 6);
monticulo7.scale.set(1.8, 0.4, 1.5);
monticulo7.receiveShadow = true;
monticulo7.castShadow = true;
scene.add(monticulo7);

const monticulo8 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo8.position.set(0, 0.2, 6);
monticulo8.scale.set(2.2, 0.45, 1.8);
monticulo8.receiveShadow = true;
monticulo8.castShadow = true;
scene.add(monticulo8);

const monticulo9 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo9.position.set(-4, 0.2, 6);
monticulo9.scale.set(1.8, 0.4, 1.5);
monticulo9.receiveShadow = true;
monticulo9.castShadow = true;
scene.add(monticulo9);

// --- LADO IZQUIERDO ---
const monticulo10 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo10.position.set(-6, 0.2, 3);
monticulo10.scale.set(1.5, 0.3, 1.8);
monticulo10.receiveShadow = true;
monticulo10.castShadow = true;
scene.add(monticulo10);

const monticulo11 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo11.position.set(-6, 0.2, 0);
monticulo11.scale.set(1.6, 0.35, 2.0);
monticulo11.receiveShadow = true;
monticulo11.castShadow = true;
scene.add(monticulo11);

const monticulo12 = new THREE.Mesh(geoMonticulo, matNieve);
monticulo12.position.set(-6, 0.2, -3);
monticulo12.scale.set(1.5, 0.3, 1.8);
monticulo12.receiveShadow = true;
monticulo12.castShadow = true;
scene.add(monticulo12);

// ==========================================
// INSTANCIAS DE PINOS (Camino espaciado + círculo trasero + árboles extra en el frente)
// ==========================================
const pino1 = new pino();
pino1.pino.position.set(-5.8, 0, -6.2);
pino1.pino.rotation.y = 0.4;
pino1.pino.scale.set(1.4, 1.5, 1.4);
scene.add(pino1.pino);

const pino2 = new pino();
pino2.pino.position.set(5.8, 0, -6.2);
pino2.pino.rotation.y = -0.5;
pino2.pino.scale.set(1.6, 1.7, 1.6);
scene.add(pino2.pino);

const pino3 = new pino();
pino3.pino.position.set(-8.2, 0, -3.5);
pino3.pino.rotation.y = 0.8;
pino3.pino.scale.set(1.2, 1.3, 1.2);
scene.add(pino3.pino);

const pino4 = new pino();
pino4.pino.position.set(8.2, 0, -3.5);
pino4.pino.rotation.y = -0.7;
pino4.pino.scale.set(1.3, 1.4, 1.3);
scene.add(pino4.pino);

// Círculo trasero alrededor del árbol (z = -25.5), bien separado
const pino5 = new pino();
pino5.pino.position.set(-3.6, 0, -30.5);
pino5.pino.rotation.y = 0.2;
pino5.pino.scale.set(1.75, 1.85, 1.75);
scene.add(pino5.pino);

const pino6 = new pino();
pino6.pino.position.set(3.6, 0, -30.5);
pino6.pino.rotation.y = -0.3;
pino6.pino.scale.set(1.75, 1.85, 1.75);
scene.add(pino6.pino);

const pino7 = new pino();
pino7.pino.position.set(-2.4, 0, -5.2);
pino7.pino.rotation.y = 0.6;
pino7.pino.scale.set(0.9, 0.95, 0.9);
scene.add(pino7.pino);

const pino8 = new pino();
pino8.pino.position.set(2.4, 0, -5.2);
pino8.pino.rotation.y = -0.4;
pino8.pino.scale.set(1.0, 1.1, 1.0);
scene.add(pino8.pino);

// --- FILA VERTICAL IZQUIERDA (Camino con buena separación) ---
const pinoCaminoIzq1 = new pino();
pinoCaminoIzq1.pino.position.set(-4.2, 0, -10.5);
pinoCaminoIzq1.pino.rotation.y = 0.3;
pinoCaminoIzq1.pino.scale.set(1.4, 1.5, 1.4);
scene.add(pinoCaminoIzq1.pino);

const pinoCaminoIzq2 = new pino();
pinoCaminoIzq2.pino.position.set(-4.4, 0, -16.0);
pinoCaminoIzq2.pino.rotation.y = 0.5;
pinoCaminoIzq2.pino.scale.set(1.5, 1.6, 1.5);
scene.add(pinoCaminoIzq2.pino);

const pinoCaminoIzq3 = new pino();
pinoCaminoIzq3.pino.position.set(-5.8, 0, -21.5);
pinoCaminoIzq3.pino.rotation.y = -0.2;
pinoCaminoIzq3.pino.scale.set(1.6, 1.7, 1.6);
scene.add(pinoCaminoIzq3.pino);

const pinoCaminoIzq4 = new pino();
pinoCaminoIzq4.pino.position.set(0, 0, -31.5);
pinoCaminoIzq4.pino.rotation.y = 0.4;
pinoCaminoIzq4.pino.scale.set(1.8, 1.9, 1.8);
scene.add(pinoCaminoIzq4.pino);

// --- FILA VERTICAL DERECHA (Camino con buena separación) ---
const pinoCaminoDer1 = new pino();
pinoCaminoDer1.pino.position.set(4.2, 0, -10.5);
pinoCaminoDer1.pino.rotation.y = -0.3;
pinoCaminoDer1.pino.scale.set(1.4, 1.5, 1.4);
scene.add(pinoCaminoDer1.pino);

const pinoCaminoDer2 = new pino();
pinoCaminoDer2.pino.position.set(4.4, 0, -16.0);
pinoCaminoDer2.pino.rotation.y = -0.5;
pinoCaminoDer2.pino.scale.set(1.5, 1.6, 1.5);
scene.add(pinoCaminoDer2.pino);

const pinoCaminoDer3 = new pino();
pinoCaminoDer3.pino.position.set(5.8, 0, -21.5);
pinoCaminoDer3.pino.rotation.y = 0.2;
pinoCaminoDer3.pino.scale.set(1.6, 1.7, 1.6);
scene.add(pinoCaminoDer3.pino);

const pinoCaminoDer4 = new pino();
pinoCaminoDer4.pino.position.set(-6.5, 0, -26.5);
pinoCaminoDer4.pino.rotation.y = -0.4;
pinoCaminoDer4.pino.scale.set(1.7, 1.8, 1.7);
scene.add(pinoCaminoDer4.pino);

// --- PINOS EXTRA ALREDEDOR DEL ÁRBOL Y LATERALES ---
const pinoFondoIzq = new pino();
pinoFondoIzq.pino.position.set(-8.6, 0, -14.5);
pinoFondoIzq.pino.rotation.y = 0.7;
pinoFondoIzq.pino.scale.set(1.8, 1.9, 1.8);
scene.add(pinoFondoIzq.pino);

const pinoFondoDer = new pino();
pinoFondoDer.pino.position.set(8.6, 0, -14.5);
pinoFondoDer.pino.rotation.y = -0.7;
pinoFondoDer.pino.scale.set(1.8, 1.9, 1.8);
scene.add(pinoFondoDer.pino);

const pinoCirculo1 = new pino();
pinoCirculo1.pino.position.set(6.5, 0, -26.5);
pinoCirculo1.pino.rotation.y = 0.6;
pinoCirculo1.pino.scale.set(1.7, 1.8, 1.7);
scene.add(pinoCirculo1.pino);

const pinoCirculo2 = new pino();
pinoCirculo2.pino.position.set(-5.6, 0, -29.0);
pinoCirculo2.pino.rotation.y = -0.5;
pinoCirculo2.pino.scale.set(1.65, 1.75, 1.65);
scene.add(pinoCirculo2.pino);

const pinoCirculo3 = new pino();
pinoCirculo3.pino.position.set(5.6, 0, -29.0);
pinoCirculo3.pino.rotation.y = 0.4;
pinoCirculo3.pino.scale.set(1.65, 1.75, 1.65);
scene.add(pinoCirculo3.pino);

const pinoCaminoExtraIzq = new pino();
pinoCaminoExtraIzq.pino.position.set(-4.3, 0, -13.2);
pinoCaminoExtraIzq.pino.rotation.y = 0.25;
pinoCaminoExtraIzq.pino.scale.set(1.35, 1.45, 1.35);
scene.add(pinoCaminoExtraIzq.pino);

const pinoCaminoExtraDer = new pino();
pinoCaminoExtraDer.pino.position.set(4.3, 0, -13.2);
pinoCaminoExtraDer.pino.rotation.y = -0.25;
pinoCaminoExtraDer.pino.scale.set(1.35, 1.45, 1.35);
scene.add(pinoCaminoExtraDer.pino);

// --- ÁRBOLES EXTRA CERCA DE LA CASA, MUÑECOS DE NIEVE Y OSO (Frente) ---
const pinoFrente1 = new pino();
pinoFrente1.pino.position.set(-8.8, 0, 2.2);
pinoFrente1.pino.rotation.y = 0.5;
pinoFrente1.pino.scale.set(1.15, 1.25, 1.15);
scene.add(pinoFrente1.pino);

const pinoFrente2 = new pino();
pinoFrente2.pino.position.set(-7.6, 0, 6.2);
pinoFrente2.pino.rotation.y = 0.35;
pinoFrente2.pino.scale.set(0.95, 1.05, 0.95);
scene.add(pinoFrente2.pino);

const pinoFrente3 = new pino();
pinoFrente3.pino.position.set(8.6, 0, -1.8);
pinoFrente3.pino.rotation.y = -0.4;
pinoFrente3.pino.scale.set(1.25, 1.35, 1.25);
scene.add(pinoFrente3.pino);

const pinoFrente4 = new pino();
pinoFrente4.pino.position.set(8.8, 0, 4.8);
pinoFrente4.pino.rotation.y = -0.6;
pinoFrente4.pino.scale.set(1.05, 1.15, 1.05);
scene.add(pinoFrente4.pino);

const pinoFrente5 = new pino();
pinoFrente5.pino.position.set(7.8, 0, 10.6);
pinoFrente5.pino.rotation.y = -0.25;
pinoFrente5.pino.scale.set(0.85, 0.95, 0.85);
scene.add(pinoFrente5.pino);


// ==========================================
// INSTANCIA DEL ÁRBOL DE NAVIDAD (Casi en la orilla trasera, z = -25.5)
// ==========================================
const arbolCentral = new arbolNavideno();
arbolCentral.arbol.position.set(0, 0, -25.5);
arbolCentral.arbol.rotation.y = 0.3;
arbolCentral.arbol.scale.set(1.5, 1.5, 1.5);
scene.add(arbolCentral.arbol);


// ==========================================
// INSTANCIAS DE REGALOS (Círculo más separado del árbol para verse mejor)
// ==========================================
const regalo1 = new regalo();
regalo1.regalo.position.set(2.5, 0.1, -23.9);
regalo1.regalo.rotation.y = 0.4;
scene.add(regalo1.regalo);

const regalo2 = new regalo();
regalo2.regalo.position.set(3.2, 0.1, -25.8);
regalo2.regalo.rotation.y = -0.6;
scene.add(regalo2.regalo);

const regalo3 = new regalo();
regalo3.regalo.position.set(2.0, 0.1, -27.7);
regalo3.regalo.rotation.y = 0.8;
scene.add(regalo3.regalo);

const regalo4 = new regalo();
regalo4.regalo.position.set(-0.4, 0.1, -28.4);
regalo4.regalo.rotation.y = -0.2;
scene.add(regalo4.regalo);

const regalo5 = new regalo();
regalo5.regalo.position.set(-2.6, 0.1, -27.3);
regalo5.regalo.rotation.y = 1.1;
scene.add(regalo5.regalo);

const regalo6 = new regalo();
regalo6.regalo.position.set(-3.2, 0.1, -25.2);
regalo6.regalo.rotation.y = -0.5;
scene.add(regalo6.regalo);

const regalo7 = new regalo();
regalo7.regalo.position.set(-2.1, 0.1, -23.4);
regalo7.regalo.rotation.y = 0.3;
scene.add(regalo7.regalo);

const regalo8 = new regalo();
regalo8.regalo.position.set(0.4, 0.1, -23.0);
regalo8.regalo.rotation.y = -0.9;
scene.add(regalo8.regalo);


// ==========================================
// INSTANCIAS DE BOTELLAS GRANDES (Botellas del lado del oso movidas un poco a la izquierda)
// ==========================================
const botella1 = new botellaNavidad();
botella1.botella.position.set(-5.6, 0.18, 2.2);
botella1.botella.rotation.y = 0.5;
botella1.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella1.botella);

const botella2 = new botellaNavidad();
botella2.botella.position.set(4.8, 0.18, 2.8);
botella2.botella.rotation.y = -0.4;
botella2.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella2.botella);

const botella3 = new botellaNavidad();
botella3.botella.position.set(-6.2, 0.18, -1.8);
botella3.botella.rotation.y = 1.2;
botella3.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella3.botella);

const botella4 = new botellaNavidad();
botella4.botella.position.set(5.2, 0.18, -2.2);
botella4.botella.rotation.y = -0.8;
botella4.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella4.botella);

const botella5 = new botellaNavidad();
botella5.botella.position.set(-5.2, 0.18, 5.2);
botella5.botella.rotation.y = 0.2;
botella5.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella5.botella);

const botella6 = new botellaNavidad();
botella6.botella.position.set(3.2, 0.18, 5.2);
botella6.botella.rotation.y = -0.3;
botella6.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella6.botella);

const botella7 = new botellaNavidad();
botella7.botella.position.set(-4.3, 0.18, 4.7);
botella7.botella.rotation.y = 0.9;
botella7.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella7.botella);

const botella8 = new botellaNavidad();
botella8.botella.position.set(-0.4, 0.18, 4.9);
botella8.botella.rotation.y = -1.1;
botella8.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella8.botella);

const botella9 = new botellaNavidad();
botella9.botella.position.set(-2.1, 0.18, -8.8);
botella9.botella.rotation.y = 0.45;
botella9.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella9.botella);

const botella10 = new botellaNavidad();
botella10.botella.position.set(2.2, 0.18, -12.8);
botella10.botella.rotation.y = -0.75;
botella10.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella10.botella);

const botella11 = new botellaNavidad();
botella11.botella.position.set(-2.4, 0.18, -19.5);
botella11.botella.rotation.y = 1.05;
botella11.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella11.botella);

const botella12 = new botellaNavidad();
botella12.botella.position.set(8.2, 0.18, -21.5);
botella12.botella.rotation.y = -0.55;
botella12.botella.scale.set(0.9, 0.9, 0.9);
scene.add(botella12.botella);


// ==========================================
// INSTANCIA DEL OSO POLAR (Movido un poco hacia la izquierda para dar espacio al centro)
// ==========================================
const osoNavideno = new osoPolar();
osoNavideno.oso.position.set(-2.2, 0.18, 5.2);
osoNavideno.oso.rotation.y = 0.15;
osoNavideno.oso.scale.set(2.45, 2.45, 2.45);
scene.add(osoNavideno.oso);


// ==========================================
// FOCA NAVIDEÑA (En el espacio libre del centro-frente, ligeramente a un lado sin bloquear el camino)
// ==========================================
const miFocaNavidena = new focaNavidena();
miFocaNavidena.foca.position.set(-2.9, 0.15, -2.2);
miFocaNavidena.foca.rotation.y = 1.05;
miFocaNavidena.foca.scale.set(1.95, 1.95, 1.95);
scene.add(miFocaNavidena.foca);


// ==========================================
// MUÑECOS DE NIEVE Y RENO BEBÉ
// ==========================================
const miMuneco1 = new MunecoNieve();
const objetoMuneco1 = miMuneco1.getObject();

objetoMuneco1.position.set(5.5, 0, 8.2);
objetoMuneco1.rotation.y = -Math.PI / 5;
scene.add(objetoMuneco1);

const miMuneco2 = new MunecoNieve();
const objetoMuneco2 = miMuneco2.getObject();

objetoMuneco2.position.set(6.2, 0, 9.6);
objetoMuneco2.scale.set(0.65, 0.65, 0.65);
objetoMuneco2.rotation.y = Math.PI / 7;
scene.add(objetoMuneco2);

const miRenoBebe = new renoBebe();
miRenoBebe.reno.position.set(4.1, 0.15, 9.2);
miRenoBebe.reno.rotation.y = -0.75;
miRenoBebe.reno.scale.set(1.15, 1.15, 1.15);
scene.add(miRenoBebe.reno);


// ==========================================
// PINGÜINOS (Originales + 2 pingüinos bebé extra en la parte trasera)
// ==========================================
const miPinguino1 = new Pinguino();
const objetoPinguino1 = miPinguino1.getObject();

objetoPinguino1.position.set(-6.5, 0, 8.5);
objetoPinguino1.rotation.y = Math.PI / 6;
scene.add(objetoPinguino1);

const miPinguino2 = new Pinguino();
const objetoPinguino2 = miPinguino2.getObject();

objetoPinguino2.position.set(-4.3, 0, 9.8);
objetoPinguino2.scale.set(0.6, 0.6, 0.6);
objetoPinguino2.rotation.y = -Math.PI / 8;
scene.add(objetoPinguino2);

const miPinguinoBebeExtra1 = new Pinguino();
const objetoPinguinoBebeExtra1 = miPinguinoBebeExtra1.getObject();

objetoPinguinoBebeExtra1.position.set(-2.2, 0, -14.2);
objetoPinguinoBebeExtra1.scale.set(0.58, 0.58, 0.58);
objetoPinguinoBebeExtra1.rotation.y = 0.35;
scene.add(objetoPinguinoBebeExtra1);

const miPinguinoBebeExtra2 = new Pinguino();
const objetoPinguinoBebeExtra2 = miPinguinoBebeExtra2.getObject();

objetoPinguinoBebeExtra2.position.set(2.3, 0, -20.8);
objetoPinguinoBebeExtra2.scale.set(0.58, 0.58, 0.58);
objetoPinguinoBebeExtra2.rotation.y = -0.35;
scene.add(objetoPinguinoBebeExtra2);


// ==========================================
// INSTANCIAS DE BASTONES DE CARAMELO (Ligeramente más pequeños, repartidos por toda la escena y más atrás)
// ==========================================
const baston1 = new bastonCaramelo();
baston1.baston.position.set(-4.6, 0.15, 2.2);
baston1.baston.rotation.set(0.1, 0.4, -0.15);
baston1.baston.scale.set(1.05, 1.05, 1.05);
scene.add(baston1.baston);

const baston2 = new bastonCaramelo();
baston2.baston.position.set(2.5, 0.15, 5.2);
baston2.baston.rotation.set(-0.1, -0.5, 0.15);
baston2.baston.scale.set(1.05, 1.05, 1.05);
scene.add(baston2.baston);

const baston3 = new bastonCaramelo();
baston3.baston.position.set(-7.8, 0.15, -2.2);
baston3.baston.rotation.set(0.05, 1.1, 0.1);
baston3.baston.scale.set(1.85, 1.85, 1.1);
scene.add(baston3.baston);

const baston4 = new bastonCaramelo();
baston4.baston.position.set(6.8, 0.15, 5.2);
baston4.baston.rotation.set(-0.08, -1.2, -0.1);
baston4.baston.scale.set(1.85, 1.85, 1.1);
scene.add(baston4.baston);

const baston5 = new bastonCaramelo();
baston5.baston.position.set(-2.2, 0.15, -7.8);
baston5.baston.rotation.set(0.12, 0.7, -0.1);
baston5.baston.scale.set(1.9, 1.9, 1.1);
scene.add(baston5.baston);

const baston6 = new bastonCaramelo();
baston6.baston.position.set(2.2, 0.15, -8.2);
baston6.baston.rotation.set(-0.12, -0.8, 0.12);
baston6.baston.scale.set(1.9, 1.9, 1.1);
scene.add(baston6.baston);

const baston7 = new bastonCaramelo();
baston7.baston.position.set(-7.0, 0.15, 6.5);
baston7.baston.rotation.set(0.1, 0.2, 0.15);
baston7.baston.scale.set(1.95, 1.95, 1.15);
scene.add(baston7.baston);

const baston8 = new bastonCaramelo();
baston8.baston.position.set(8.0, 0.15, 8.5);
baston8.baston.rotation.set(0.1, -0.3, -0.15);
baston8.baston.scale.set(1.95, 1.95, 1.15);
scene.add(baston8.baston);

const baston9 = new bastonCaramelo();
baston9.baston.position.set(-2.3, 0.15, -11.8);
baston9.baston.rotation.set(0.08, 0.6, -0.1);
baston9.baston.scale.set(1.85, 1.85, 1.1);
scene.add(baston9.baston);

const baston10 = new bastonCaramelo();
baston10.baston.position.set(2.3, 0.15, -16.8);
baston10.baston.rotation.set(-0.08, -0.9, 0.1);
baston10.baston.scale.set(1.85, 1.85, 1.1);
scene.add(baston10.baston);

const baston11 = new bastonCaramelo();
baston11.baston.position.set(-7.8, 0.15, -19.5);
baston11.baston.rotation.set(0.1, 0.4, 0.12);
baston11.baston.scale.set(1.9, 1.9, 1.1);
scene.add(baston11.baston);

const baston12 = new bastonCaramelo();
baston12.baston.position.set(2.2, 0.15, -31.8);
baston12.baston.rotation.set(-0.1, -0.4, -0.12);
baston12.baston.scale.set(1.9, 1.9, 1.1);
scene.add(baston12.baston);


// ==========================================
// INSTANCIA DE CABAÑA NAVIDEÑA (Zona derecha)
// ==========================================
const cabanaNavidena = new casa();
cabanaNavidena.casa.position.set(6.2, 0.18, 0.8);
cabanaNavidena.casa.rotation.y = -0.65;
cabanaNavidena.casa.scale.set(2.15, 2.15, 2.15);
scene.add(cabanaNavidena.casa);

import { copoDestellante } from 'copoDestellante';

// ==========================================
// COPOS DE NIEVE DESTELLANTES (8 repartidos en la escena)
// ==========================================
const copo1 = new copoDestellante();
copo1.copo.position.set(-1.5, 2.2, 7.5);
copo1.copo.scale.set(0.9, 0.9, 0.9);
scene.add(copo1.copo);

const copo2 = new copoDestellante();
copo2.copo.position.set(4.8, 2.6, 8.8);
copo2.copo.scale.set(1.1, 1.1, 1.1);
scene.add(copo2.copo);

const copo3 = new copoDestellante();
copo3.copo.position.set(-5.8, 3.1, 3.5);
copo3.copo.scale.set(1.0, 1.0, 1.0);
scene.add(copo3.copo);

const copo4 = new copoDestellante();
copo4.copo.position.set(6.0, 3.5, 1.2);
copo4.copo.scale.set(1.2, 1.2, 1.2);
scene.add(copo4.copo);

const copo5 = new copoDestellante();
copo5.copo.position.set(-1.8, 2.8, -9.5);
copo5.copo.scale.set(1.05, 1.05, 1.05);
scene.add(copo5.copo);

const copo6 = new copoDestellante();
copo6.copo.position.set(2.0, 3.2, -14.5);
copo6.copo.scale.set(1.15, 1.15, 1.15);
scene.add(copo6.copo);

const copo7 = new copoDestellante();
copo7.copo.position.set(-2.2, 3.4, -22.0);
copo7.copo.scale.set(1.25, 1.25, 1.25);
scene.add(copo7.copo);

const copo8 = new copoDestellante();
copo8.copo.position.set(1.6, 3.8, -25.0);
copo8.copo.scale.set(1.3, 1.3, 1.3);
scene.add(copo8.copo);




const directionalLight = new THREE.DirectionalLight(0xffffff,0.5);
directionalLight.position.set(5,8,5);
directionalLight.castShadow = true;
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0xffffff,0.5);
scene.add(ambientLight);
