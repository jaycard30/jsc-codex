import * as THREE from 'three';

export function createApolloHallScene(): { scene: THREE.Scene; entry: THREE.Vector3; target: THREE.Vector3 } {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#111015');
  scene.add(new THREE.AmbientLight('#ffcda2', 0.5));
  const spot = new THREE.SpotLight('#fff1dc', 2, 25, 0.4, 0.5);
  spot.position.set(0, 8, 2);
  scene.add(spot);
  const capsule = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 2.6, 20), new THREE.MeshStandardMaterial({ color: '#6f6a64', metalness: 0.3, roughness: 0.7 }));
  capsule.position.y = 1.8;
  scene.add(capsule);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(8, 48), new THREE.MeshStandardMaterial({ color: '#25212a' }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  return { scene, entry: new THREE.Vector3(0, 2.3, 5), target: new THREE.Vector3(0, 1.8, 0) };
}
