import * as THREE from "three"

export function add_labeled_axes(scene) {
  scene.add(new THREE.AxesHelper(10))
  add_axis_label(scene, "X", "#ff5555", 11, 0, 0)
  add_axis_label(scene, "Y", "#55ff55", 0, 11, 0)
  add_axis_label(scene, "Z", "#6699ff", 0, 0, 11)
}

function add_axis_label(scene, letter, color, x, y, z) {
  const canvas = document.createElement("canvas")
  canvas.width = 64
  canvas.height = 64

  const text = canvas.getContext("2d")
  text.font = "bold 48px sans-serif"
  text.fillStyle = color
  text.textAlign = "center"
  text.textBaseline = "middle"
  text.fillText(letter, 32, 32)

  const material = new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(canvas)
  })
  const label = new THREE.Sprite(material)

  label.position.set(x, y, z)
  label.scale.set(2, 2, 1)
  scene.add(label)
}

export function camera_mointor(W_res, H_res, scale) {
  
}