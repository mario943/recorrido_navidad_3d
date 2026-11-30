import * as THREE from 'three';

// Seccion para la escena y configuraciones de la misma
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

// Agregamos grid para apoyo visual
const size = 10;
const divisions = 10;
const gridHelper = new THREE.GridHelper(size, divisions);
scene.add(gridHelper);

// Agregamos ejes a toda la escena
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

// Seccion para la camara y configuraciones
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1, 5);

// Seccion para crear el render (canvas) y sus configuraciones
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Seccion para iniciar nuestro plano y configuraciones
const planeGeometry = new THREE.PlaneGeometry(5, 5);
const planeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.receiveShadow = true;
scene.add(plane);

// Seccion para iniciar nuestro cubo y sus configuraciones
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff });
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.position.y = 0.5;
cube.rotation.y = -Math.PI / 4;
cube.castShadow = true;
scene.add(cube);

// Seccion para iniciar luz ambiental y sus configuraciones
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

// Mandamos instrucciones al render
renderer.render(scene, camera);