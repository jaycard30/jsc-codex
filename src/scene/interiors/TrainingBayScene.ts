import * as THREE from 'three';

export function createTrainingBayScene(): { scene: THREE.Scene; entry: THREE.Vector3; target: THREE.Vector3 } {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1a1e24');
  scene.add(new THREE.HemisphereLight('#b6d8ff', '#3a414c', 1.05));
  const rigMaterial = new THREE.MeshStandardMaterial({ color: '#3c4c61', metalness: 0.55, roughness: 0.35 });
  for (let i = -2; i <= 2; i++) {
    const rig = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 0.6), rigMaterial);
    rig.position.set(i * 1.6, 1.1, -0.5);
    scene.add(rig);
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: '#252b35' }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  return { scene, entry: new THREE.Vector3(0, 2.0, 4.2), target: new THREE.Vector3(0, 1.1, 0) };
}
