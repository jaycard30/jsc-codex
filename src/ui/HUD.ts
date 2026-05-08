export class HUD {
  private readonly locationEl: HTMLSpanElement;
  private readonly backBtn: HTMLButtonElement;

  constructor(container: HTMLElement, onBack: () => void) {
    const bar = document.createElement('div');
    bar.style.cssText = 'position:absolute;left:0;top:0;right:0;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,0));z-index:25;';
    this.locationEl = document.createElement('span');
    this.locationEl.textContent = 'Exterior';
    this.backBtn = document.createElement('button');
    this.backBtn.textContent = 'Back to Exterior';
    this.backBtn.style.cssText = 'padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(2,8,16,.66);color:#fff;min-height:40px;';
    this.backBtn.onclick = onBack;
    bar.append(this.locationEl, this.backBtn);
    container.appendChild(bar);
    this.showBack(false);
  }
  setLocation(name: string): void { this.locationEl.textContent = name; }
  showBack(show: boolean): void { this.backBtn.style.display = show ? 'block' : 'none'; }
}
