import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class TouchControls {
  static tune(controls: OrbitControls, compact: boolean): void {
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.rotateSpeed = compact ? 0.75 : 0.95;
    controls.zoomSpeed = compact ? 0.9 : 1.1;
    controls.panSpeed = compact ? 0.7 : 0.9;
    controls.touches.ONE = 0;
    controls.minDistance = compact ? 1.8 : 5;
    controls.maxDistance = compact ? 10 : 70;
  }
}
