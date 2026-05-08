export type LocationName = 'Exterior' | 'Mission Control' | 'Apollo Exhibit' | 'Training Bay';

export class SceneRouter {
  private current: LocationName = 'Exterior';
  getCurrent(): LocationName { return this.current; }
  setCurrent(next: LocationName): void { this.current = next; }
}
