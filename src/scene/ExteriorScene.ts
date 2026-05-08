import * as THREE from 'three';

export type ExteriorBuilding = { id: string; mesh: THREE.Mesh; entry: THREE.Vector3; interior: 'Mission Control' | 'Apollo Exhibit' | 'Training Bay' };

export function createExteriorScene(): { scene: THREE.Scene; buildings: ExteriorBuilding[]; update: (t: number) => void } {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#80c2ff');
  scene.fog = new THREE.Fog('#8ac9ff', 35, 120);
  scene.add(new THREE.HemisphereLight('#bde4ff', '#56717f', 0.75));
  const sun = new THREE.DirectionalLight('#ffe3ba', 2.3);
  sun.position.set(20, 35, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ color: '#6c9971', roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const poolMat = new THREE.MeshPhysicalMaterial({ color: '#66a7da', metalness: 0.2, roughness: 0.08, transmission: 0.4, clearcoat: 1 });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(20, 10, 40, 40), poolMat); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.03, 10); scene.add(pool);
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 16), new THREE.MeshBasicMaterial({ color: '#d9efff', side: THREE.BackSide, transparent: true, opacity: 0.3 })); scene.add(clouds);

  const makeBuilding = (id: ExteriorBuilding['id'], x: number, z: number, interior: ExteriorBuilding['interior']) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(8, 6, 8), new THREE.MeshPhysicalMaterial({ color: '#9cb5c9', roughness: 0.2, metalness: 0.6, transmission: 0.15 }));
    mesh.position.set(x, 3, z); mesh.castShadow = true; mesh.userData.objectId = id;
    scene.add(mesh);
    return { id, mesh, interior, entry: new THREE.Vector3(x, 2.5, z + 8) };
  };

  const buildings = [
    makeBuilding('bldg_mission_control', -14, -10, 'Mission Control'),
    makeBuilding('bldg_apollo_hall', 0, -10, 'Apollo Exhibit'),
    makeBuilding('bldg_training_bay', 14, -10, 'Training Bay')
  ];
  const rover = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 3.1), new THREE.MeshStandardMaterial({ color: '#d8d9dc' })); rover.position.set(-9, .6, 5); rover.userData.objectId='vehicle_rover'; scene.add(rover);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.2), new THREE.MeshStandardMaterial({ color: '#fff' })); flag.position.set(10,2.8,4); flag.userData.objectId='flag_us'; scene.add(flag);
  const astronaut = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 1.4), new THREE.MeshStandardMaterial({ color: '#eef1f8' })); astronaut.position.set(3,1.2,2); astronaut.userData.objectId='astronaut_team'; scene.add(astronaut);

  return {
    scene,
    buildings,
    update: (t) => {
      poolMat.normalScale.set(0.06 + Math.sin(t * 0.8) * 0.02, 0.08);
      clouds.rotation.y = t * 0.01;
    }
  };
}
