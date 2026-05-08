import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { createExteriorScene } from './scene/ExteriorScene';
import { createMissionControlScene } from './scene/interiors/MissionControlScene';
import { createApolloHallScene } from './scene/interiors/ApolloHallScene';
import { createTrainingBayScene } from './scene/interiors/TrainingBayScene';
import { CameraDirector } from './navigation/CameraDirector';
import { SceneRouter } from './navigation/SceneRouter';
import { HUD } from './ui/HUD';
import { InfoLabel } from './ui/InfoLabel';
import { TouchControls } from './input/TouchControls';

export function bootApp(root: HTMLElement): void {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  root.appendChild(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500);
  const router = new SceneRouter();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const exterior = createExteriorScene();
  const interiors = { 'Mission Control': createMissionControlScene(), 'Apollo Exhibit': createApolloHallScene(), 'Training Bay': createTrainingBayScene() };
  let activeScene = exterior.scene;
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.5, 0);
  controls.update();
  TouchControls.tune(controls, false);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(activeScene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.8, 0.3, 0.88));

  const hud = new HUD(root, () => transitionTo('Exterior'));
  let selectedObjectId: string | null = null;
  const info = new InfoLabel(root, () => { selectedObjectId = null; info.setSelectedObject(null); });

  const transitionTo = (location: keyof typeof interiors | 'Exterior') => {
    router.setCurrent(location);
    hud.setLocation(location);
    hud.showBack(location !== 'Exterior');
    if (location === 'Exterior') {
      activeScene = exterior.scene;
      camera.position.set(0, 19, 34);
      controls.target.set(0, 2, 0);
      TouchControls.tune(controls, false);
    } else {
      const interior = interiors[location];
      activeScene = interior.scene;
      camera.position.copy(interior.entry);
      controls.target.copy(interior.target);
      TouchControls.tune(controls, true);
    }
    composer.passes[0] = new RenderPass(activeScene, camera);
    controls.update();
    selectedObjectId = null;
    info.setSelectedObject(null);
  };

  const tap = (x: number, y: number) => {
    pointer.x = (x / window.innerWidth) * 2 - 1;
    pointer.y = -(y / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(activeScene.children, true);
    if (!hits.length) { selectedObjectId = null; info.setSelectedObject(null); return; }
    const id = hits[0].object.userData.objectId as string | undefined;
    if (!id) { selectedObjectId = null; info.setSelectedObject(null); return; }
    if (selectedObjectId === id) selectedObjectId = null; else selectedObjectId = id;
    info.setSelectedObject(selectedObjectId);
    if (router.getCurrent() === 'Exterior') {
      const found = exterior.buildings.find((b) => b.id === id);
      if (found) transitionTo(found.interior);
    }
  };

  renderer.domElement.addEventListener('pointerup', (e) => tap(e.clientX, e.clientY));
  const resize = () => {
    const w = window.innerWidth; const h = window.innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    composer.setSize(w, h);
  };
  window.addEventListener('resize', resize); resize();

  const director = new CameraDirector();
  director.playOpening(camera, new THREE.Vector3(0, 2, 0), (enabled) => (controls.enabled = enabled));

  const clock = new THREE.Clock();
  const frame = () => {
    requestAnimationFrame(frame);
    exterior.update(clock.elapsedTime);
    if (router.getCurrent() === 'Mission Control') {
      activeScene.traverse((obj) => { if ((obj as any).userData?.animate) (obj as THREE.Mesh).rotation.y += 0.0025; });
    }
    controls.update();
    composer.render();
  };
  frame();
}
