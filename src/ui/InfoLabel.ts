import { getObjectFact } from '../navigation/ObjectRegistry';

export class InfoLabel {
  private readonly root: HTMLDivElement;
  private readonly content: HTMLDivElement;
  private readonly closeBtn: HTMLButtonElement;
  private selectedObjectId: string | null = null;

  constructor(container: HTMLElement, onClear: () => void) {
    this.root = document.createElement('div');
    this.root.style.cssText = 'position:absolute;left:50%;bottom:84px;transform:translateX(-50%);min-width:220px;max-width:320px;background:rgba(8,11,20,.84);backdrop-filter:blur(6px);border:1px solid rgba(170,220,255,.35);border-radius:14px;padding:12px;display:none;z-index:20;';
    this.content = document.createElement('div');
    this.closeBtn = document.createElement('button');
    this.closeBtn.textContent = '✕';
    this.closeBtn.style.cssText = 'position:absolute;right:8px;top:6px;background:transparent;color:#fff;border:none;font-size:18px;min-width:32px;min-height:32px;';
    this.closeBtn.onclick = () => onClear();
    this.root.append(this.closeBtn, this.content);
    container.appendChild(this.root);
  }

  setSelectedObject(id: string | null): void {
    if (!id) {
      this.selectedObjectId = null;
      this.root.style.display = 'none';
      return;
    }
    const fact = getObjectFact(id);
    if (!fact) {
      this.root.style.display = 'none';
      return;
    }
    this.selectedObjectId = id;
    this.content.innerHTML = `<strong>${fact.label}</strong><br/><small>${fact.fact}</small>`;
    this.root.style.display = 'block';
  }

  getSelectedObjectId(): string | null {
    return this.selectedObjectId;
  }
}
