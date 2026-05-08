import * as THREE from 'three';

export function createMissionControlScene(): { scene: THREE.Scene; entry: THREE.Vector3; target: THREE.Vector3 } {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#050b14');
  scene.add(new THREE.AmbientLight('#7ba5ff', 0.45));
  const key = new THREE.DirectionalLight('#b7d0ff', 1.1);
  key.position.set(3, 7, 2);
  scene.add(key);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshStandardMaterial({ color: '#13161f', roughness: 0.8 }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 0.2), new THREE.MeshStandardMaterial({ color: '#0e1d35', emissive: '#0e5ea0', emissiveIntensity: 0.4 }));
  wall.position.set(0, 2.2, -4);
  wall.userData.animate = true;
  scene.add(wall);
  return { scene, entry: new THREE.Vector3(0, 2.1, 5.2), target: new THREE.Vector3(0, 1.8, -1) };
}
