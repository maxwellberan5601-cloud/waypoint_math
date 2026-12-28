import "./style.css"

import * as THREE from "three";

import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import { array } from "three/tsl";

// scene, camera, render
//scene holds conatiner for everything


const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({canvas: document.querySelector("#bg"),})

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

renderer.render(scene, camera);


const pointlight = new THREE.PointLight(0xfffff, 300);
pointlight.position.set(5,5,5);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(pointlight);


const lightHelper = new THREE.PointLightHelper(pointlight) //visualise where 

const gridHelper = new THREE.GridHelper(200, 50); 

scene.add(lightHelper, gridHelper);

scene.add(lightHelper, gridHelper)

const controls = new OrbitControls(camera, renderer.domElement);
//game loop

// const origin = new THREE.Vector3(0, 0, 10);
// const vector = new THREE.Vector3(0, 0, 0);

// const arrow = new THREE.ArrowHelper(
//   -vector.clone().normalize(),
//   origin,
//   vector.length(),
//   0x00ff00
// );

function vector_maker([ox,oy,oz],[dirx,diry,dirz]) {
  const origin = new THREE.Vector3(ox, oy, oz);
  const direction = new THREE.Vector3(dirx, diry, dirz);
  const length = direction.length();

  if (length === 0) return;

  const arrow = new THREE.ArrowHelper(direction.normalize(), origin, length, 0x00ff00);
  scene.add(arrow);
}



function animate() {
  requestAnimationFrame(animate); //call animate function when the browser is ready
  renderer.render(scene, camera);


  controls.update();
}
// console.log(vector)
// console.log(`vector length = ${vector.length()}`)

vector_maker([0,10,0],[0,-10,0])
animate()