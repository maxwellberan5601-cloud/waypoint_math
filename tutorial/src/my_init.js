

import * as THREE from "three";

export function my_window(renderer, camera,scene) {
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);

  camera.up.set(0, 0, 1);
  camera.position.set(20, -20, 15);
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}


export function my_light(scene,pointlight) {

  pointlight.position.set(5,5,5);

  scene.add(pointlight);
}


export function helpers(scene, pointlight) {
  const lightHelper = new THREE.PointLightHelper(pointlight) //visualise where 
  const gridHelper = new THREE.GridHelper(200, 50); 
  gridHelper.rotation.x = Math.PI / 2;
  scene.add(lightHelper, gridHelper);
}