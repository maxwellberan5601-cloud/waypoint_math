import "./style.css"

import * as THREE from "three";
import * as WAY from "./way_point_math.js"
import { add_labeled_axes } from "./labeled_axes.js"

import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import { array } from "three/tsl";

// scene, camera, render
//scene holds conatiner for everything


const height = 10
const FOVy_deg = 30
const FOVx_deg = 30


const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({canvas: document.querySelector("#bg"),})

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

camera.up.set(0, 0, 1);
camera.position.set(20, -20, 15);
camera.lookAt(0, 0, 0);

renderer.render(scene, camera);


const pointlight = new THREE.PointLight(0xfffff, 300);
pointlight.position.set(5,5,5);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(pointlight);


const lightHelper = new THREE.PointLightHelper(pointlight) //visualise where 

const gridHelper = new THREE.GridHelper(200, 50); 

gridHelper.rotation.x = Math.PI / 2;

scene.add(lightHelper, gridHelper);

scene.add(lightHelper, gridHelper)

add_labeled_axes(scene)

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
const side = 0
const front = 1

const side_arrows = []
const front_arrows = []

function vector_maker([ox,oy,oz],[dirx,diry,dirz], color, orien) {
  const origin = new THREE.Vector3(ox, oy, oz);
  const direction = new THREE.Vector3(dirx, diry, dirz).sub(origin);
  const length = direction.length();

  if (length === 0) return;

  const arrow = new THREE.ArrowHelper(direction.normalize(), origin, length, color);
  scene.add(arrow);
  //why
  if(orien == side) {
    side_arrows.push(arrow) //what this doing 
  }
  if(orien == front) {
    side_arrows.push(arrow) //what this doing 
  }
}







function animate() {
  requestAnimationFrame(animate); //call animate function when the browser is ready
  renderer.render(scene, camera);


  controls.update();
}
// console.log(vector)
// console.log(`vector length = ${vector.length()}`)

function side_view_arrow(elv_deg) {

   for (const arrow of side_arrows) {
    scene.remove(arrow)
    arrow.line.material.dispose()
    arrow.cone.material.dispose()
  }
  side_arrows.length = 0



  const [dcentrex,d_nearx, d_farx] = WAY.side_vectors(height, elv_deg, FOVy_deg)
  if (dcentrex !== null) {vector_maker([0,0,10],[dcentrex,0,0], "#FF0000", side)}
  if (d_nearx !== null) {vector_maker([0,0,10],[d_nearx,0,0], "#18b131", side)}
  if (d_farx !== null) {vector_maker([0,0,10],[d_farx,0,0],"#2a18b1", side)}
  
}

function front_view_arrows (roll_deg,elv_deg, x) {
  for (const arrow of front_arrows) {
    scene.remove(arrow)
    arrow.line.material.dispose()
    arrow.cone.material.dispose()
  }
  front_arrows.length = 0



  const [y_left,y_right] = WAY.front_vectors(height, elv_deg, FOVy_deg)
  vector_maker([0,0,10],[x,y_left,0], "#FF0000", front)
  vector_maker([0,0,10],[x, y_right,0,0], "#18b131", front)
}



function side_view_loop() {
  requestAnimationFrame(animate); //call animate function when the browser is ready
  renderer.render(scene, camera);


  controls.update();
}



// vector_maker([0,0,10],[0,0,-10])
// animate()
const elevation = document.querySelector("#elevation")
const elevation_value = document.querySelector("#elevation_value")

function update_elevation() {
  elevation_value.textContent = `${elevation.value}°`
  side_view_arrow(elevation.valueAsNumber)
}

elevation.addEventListener("input", () => {
  update_elevation()
  update_roll_display()
})

//just adds them initally
update_elevation()


//front value 
const roll = document.querySelector("#roll")
const roll_value = document.querySelector("#roll_value")

function update_roll_display() {
  roll_value.textContent  = `${roll.value}°`
  const [dcentrex,d_nearx, d_farx] = WAY.side_vectors(height, elevation.valueAsNumber, FOVy_deg)
  front_view_arrows (roll.valueAsNumber,elevation.valueAsNumber, dcentrex)
  front_view_arrows(roll.valueAsNumber,elevation.valueAsNumber+FOVx_deg/2, d_nearx)
  front_view_arrows(roll.valueAsNumber,elevation.valueAsNumber-FOVx_deg/2, d_farx)

}

roll.addEventListener("input", () => {
  update_elevation()
  update_roll_display()
})

update_roll_display()



side_view_loop()



