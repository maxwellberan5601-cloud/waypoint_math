
import "./style.css"

const ssdds = 3

import * as THREE from "three";
import * as WAY from "./way_point_math.js"
import { add_labeled_axes } from "./labeled_axes.js"
import * as INIT from "./my_init.js"
import * as VEC from "./vector_display.js"

import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import { array } from "three/tsl";
import { or } from "three/tsl";


// scene, camera, render
//scene holds conatiner for everything


const height = 10
const FOVy_deg = 30
const FOVx_deg = 30


const side = 0
const front = 1

const origin_v = [0,0,height]

const side_arrows = []
const front_arrows = []


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({canvas: document.querySelector("#bg"),})
const controls = new OrbitControls(camera, renderer.domElement);
const pointlight = new THREE.PointLight(0xfffff, 300);

INIT.my_window(renderer, camera, scene, pointlight) 
INIT.my_light(scene, pointlight) 
INIT.helpers(scene, pointlight)
add_labeled_axes(scene)

const elevation = document.querySelector("#elevation")
const elevation_value = document.querySelector("#elevation_value")

const roll = document.querySelector("#roll")
const roll_value = document.querySelector("#roll_value")


const global_az = document.querySelector("#global_az")
const global_az_value = document.querySelector("#global_az_value")

update_elevation()
update_side_display()

//first instances


function vector_maker(origin_v,dir_v, color, orien) {
  const [ox,oy,oz] = origin_v
  const [dirx,diry,dirz] = dir_v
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

function reset_arrow_arrays() {
    for (const arrow of side_arrows) {
    scene.remove(arrow)
    arrow.line.material.dispose()
    arrow.cone.material.dispose()
  }
  side_arrows.length = 0
}

function centre_side_view_arrow_global(elv_deg, global_az_deg) {
  reset_arrow_arrays()

  // const [XG_centre,YG_centre, XG_near, YG_near, XG_far, YG_far] = WAY.side_vectors_global(height, elv_deg, FOVy_deg, global_az_deg)
  const [centre_G,centre_near_G,centre_far_G] = WAY.centre_side_vectors_global(height,elv_deg, FOVy_deg, global_az_deg);

  if (centre_G[0]) {vector_maker(origin_v,centre_G, "#FF0000", side)}
  if (centre_near_G[0]) {vector_maker(origin_v,centre_near_G, "#00ff15", side)}
  if (centre_far_G[0]) {vector_maker(origin_v,centre_far_G, "#0800ff", side)}

}

function right_side_view_arrow_global(elv_deg, global_az_deg) {
  // reset_arrow_arrays()
  const top_right_G = WAY.right_front_vectors_global(height, elv_deg, FOVy_deg, global_az_deg, FOVx_deg)
  // const [centre_right_G, bottom_right_G, top_right_G] = WAY.right_side_vectors_global(height, elv_deg, FOVy_deg, global_az_deg, FOVx_deg)
  // if (centre_right_G[0] !== null) {vector_maker(origin_v,centre_right_G, "#FF0000", front)}
  // if (bottom_right_G[0] !== null) {vector_maker(origin_v, bottom_right_G, "#18b131", front)}
  if (top_right_G[0] !== null) {vector_maker(origin_v, top_right_G, "#b118ae", front)}
  // const [x,y] = WAY.front_ground_distances_angle(2, 1, 0) 
  
}


function front_view_arrows (roll_deg,elv_deg, x) {
  for (const arrow of front_arrows) {
    scene.remove(arrow)
    arrow.line.material.dispose()
    arrow.cone.material.dispose()
  }
  front_arrows.length = 0
  const [y_left,y_right] = WAY.front_vectors_relative(height, elv_deg, FOVy_deg)
  vector_maker([0,0,10],[x,y_left,0], "#FF0000", front)
  vector_maker([0,0,10],[x, y_right,0,0], "#18b131", front)
}


function update_elevation() {
  elevation_value.textContent = `${elevation.value}°`
  side_view_arrow(elevation.valueAsNumber)
  
}


function update_system_global() {
  elevation_value.textContent = `${elevation.value}°`
  global_az_value.textContent = `${global_az.value}°`
  const elv_deg = elevation.valueAsNumber 
  const global_az_deg = global_az.valueAsNumber
  centre_side_view_arrow_global(elv_deg, global_az_deg) 
  right_side_view_arrow_global(elv_deg, global_az_deg)

  
}

function front_arrows_global(h, elv_deg, FOVy_deg, FOVx_deg, global_az_deg) {
  const [top_left_G, top_right_G, 
        side_centre_left_G, side_centre_right_G, 
        bottom_left_G, bottom_right_G]  = WAY.main_point_vectors(h, elv_deg, FOVy_deg, FOVx_deg, global_az_deg)
  
  if (top_left_G !== null) {vector_maker(origin_v,top_left_G,"#FF0000",side)}
  // if (side_far_left_G !== null) {vector_maker([0,0,h],[side_far_left_G,side_far_right_G,0],"#18b131",side)}



// "#2a18b1"


}

function update_side_display() {
  roll_value.textContent  = `${roll.value}°`
  const elv_deg = elevation.valueAsNumber
  const [dcentrex,d_nearx, d_farx] = WAY.side_vectors(height, elv_deg, FOVy_deg)
  front_view_arrows (roll.valueAsNumber,elv_deg, dcentrex)
  front_view_arrows(roll.valueAsNumber,elv_deg+FOVx_deg/2, d_nearx)
  front_view_arrows(roll.valueAsNumber, elv_deg-FOVx_deg/2, d_farx)
}


function place_dot(x, y, z, color) {
  const shape = new THREE.SphereGeometry(0.2, 16, 16)
  const material = new THREE.MeshBasicMaterial({color: "#2a18b1"})
  const dot = new THREE.Mesh(shape, material)

  dot.position.set(x, y, z)
  scene.add(dot)
  return dot
}

function main_loop() {
  requestAnimationFrame(main_loop); //call animate function when the browser is ready
  controls.update();
  renderer.render(scene, camera);
    // const global_az_rad = 26*Math.PI/180
}





const dot_x = 12
const dot_y = 2
place_dot(dot_x,dot_y,0," #da2b37")

main_loop()

// async
// elevation.addEventListener("input", () => {
//   update_elevation()
//   update_roll_display()
// })

// roll.addEventListener("input", () => {
//   update_elevation()
//   update_roll_display()
// })

elevation.addEventListener("input",update_system_global)
global_az.addEventListener("input", () => {
  update_system_global()
})









