import * as THREE from 'three';

export class CameraDirector {
  async playOpening(camera: THREE.PerspectiveCamera, lookAt: THREE.Vector3, setControlsEnabled: (enabled: boolean) => void): Promise<void> {
    setControlsEnabled(false);
    const start = new THREE.Vector3(0, 42, 72);
    const end = new THREE.Vector3(0, 19, 34);
    const control = new THREE.Vector3(0, 28, 54);
    const duration = 2800;
    const t0 = performance.now();
    await new Promise<void>((resolve) => {
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const p = new THREE.Vector3().copy(start).multiplyScalar((1 - t) * (1 - t)).add(control.clone().multiplyScalar(2 * (1 - t) * t)).add(end.clone().multiplyScalar(t * t));
        camera.position.copy(p);
        camera.lookAt(lookAt);
        if (t < 1) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
    setControlsEnabled(true);
  }
}
