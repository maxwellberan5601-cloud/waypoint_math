import "../tutorial/src/style.css"
import * as THREE from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { add_labeled_axes } from "../tutorial/src/labeled_axes.js"
import { side_vectors, front_vectors } from "../tutorial/src/way_point_math.js"

const height = 10
const vertical_fov = 30
const horizontal_fov = 30
const elevation = document.querySelector("#elevation")
const roll = document.querySelector("#roll")

function main() {
  const view = create_view()
  const arrows = []

  function refresh() {
    const angles = read_angles()
    show_angles(angles)
    draw_arrows(view.scene, arrows, angles.elevation)
  }

  elevation.addEventListener("input", refresh)
  roll.addEventListener("input", refresh)
  refresh()
  start_rendering(view)
}

function read_angles() {
  return { elevation: elevation.valueAsNumber, roll: roll.valueAsNumber }
}

function show_angles(angles) {
  document.querySelector("#elevation_value").textContent = angles.elevation + "°"
  document.querySelector("#roll_value").textContent = angles.roll + "°"
}

function create_view() {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.up.set(0, 0, 1)
  camera.position.set(20, -20, 15)
  camera.lookAt(0, 0, 0)

  const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("#bg") })
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.setSize(window.innerWidth, window.innerHeight)
  const controls = new OrbitControls(camera, renderer.domElement)

  const grid = new THREE.GridHelper(200, 50)
  grid.rotation.x = Math.PI / 2
  const light = new THREE.PointLight(0xfffff, 300)
  light.position.set(5, 5, 5)
  scene.add(grid, light, new THREE.PointLightHelper(light))
  add_labeled_axes(scene)
  return { scene, camera, renderer, controls }
}

function start_rendering(view) {
  view.renderer.setAnimationLoop(() => {
    view.controls.update()
    view.renderer.render(view.scene, view.camera)
  })
}

function draw_arrows(scene, arrows, elevation_deg) {
  for (const arrow of arrows) {
    scene.remove(arrow)
    arrow.line.material.dispose()
    arrow.cone.material.dispose()
  }
  arrows.length = 0

  const [centre, near, far] = side_vectors(height, elevation_deg, vertical_fov)
  draw_cross_section(centre, elevation_deg, "#ff0000")
  draw_cross_section(near, elevation_deg + vertical_fov / 2, "#18b131")
  draw_cross_section(far, elevation_deg - vertical_fov / 2, "#2a18b1")

  function draw_cross_section(x, angle, colour) {
    if (x === null) return
    const [left, right] = front_vectors(height, angle, horizontal_fov)
    add_arrow(x, 0, colour)
    add_arrow(x, left, "#ff0000")
    add_arrow(x, right, "#18b131")
  }

  function add_arrow(x, y, colour) {
    const origin = new THREE.Vector3(0, 0, height)
    const direction = new THREE.Vector3(x, y, 0).sub(origin)
    const length = direction.length()
    const arrow = new THREE.ArrowHelper(direction.normalize(), origin, length, colour)
    scene.add(arrow)
    arrows.push(arrow)
  }
}

main()
