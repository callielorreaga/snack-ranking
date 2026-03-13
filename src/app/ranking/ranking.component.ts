import { Component, signal, computed } from '@angular/core';
import { CdkDragDrop, CdkDropListGroup, CdkDropList, CdkDrag, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';
import html2canvas from 'html2canvas';
import { Snack, TIER_IDS, createInitialState } from '../core/constants/snacks';

const POOL_ID = 'pool';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [CdkDropListGroup, CdkDropList, CdkDrag, FormsModule],
  templateUrl: './ranking.component.html',
  styleUrl: './ranking.component.scss',
})
export class RankingComponent {
  readonly tierIds = TIER_IDS;

  private _state = signal(createInitialState());
  pool = computed(() => this._state().pool);
  tiers = computed(() => this._state().tiers);
  listTitle = signal('My Snack List');

  isEditingTitle = signal(false);
  editedTitle = signal('');

  getTierSnacks(tierId: string): Snack[] {
    return this.tiers()[tierId] ?? [];
  }

  startEditTitle(): void {
    this.editedTitle.set(this.listTitle());
    this.isEditingTitle.set(true);
  }

  saveTitle(): void {
    const t = this.editedTitle().trim();
    if (t) this.listTitle.set(t);
    this.isEditingTitle.set(false);
  }

  cancelEditTitle(): void {
    this.isEditingTitle.set(false);
  }

  reset(): void {
    this._state.set(createInitialState());
  }

  dropPool(event: CdkDragDrop<Snack[]>): void {
    this.handleDrop(event, POOL_ID);
  }

  dropTier(tierId: string, event: CdkDragDrop<Snack[]>): void {
    this.handleDrop(event, tierId);
  }

  private handleDrop(event: CdkDragDrop<Snack[]>, containerId: string): void {
    const prev = event.previousContainer.id;
    const curr = containerId;
    const prevData = event.previousContainer.data;
    const currData = event.container.data;
    const prevIndex = event.previousIndex;
    const currIndex = event.currentIndex;

    if (prev === curr) {
      const copy = [...currData];
      moveItemInArray(copy, prevIndex, currIndex);
      this.updateContainer(curr, copy);
    } else {
      const prevCopy = [...prevData];
      const currCopy = [...currData];
      transferArrayItem(prevCopy, currCopy, prevIndex, currIndex);
      this.updateContainer(prev, prevCopy);
      this.updateContainer(curr, currCopy);
    }
  }

  private updateContainer(containerId: string, snacks: Snack[]): void {
    this._state.update((s) => {
      if (containerId === POOL_ID) {
        return { ...s, pool: snacks };
      }
      return {
        ...s,
        tiers: { ...s.tiers, [containerId]: snacks },
      };
    });
  }

  async shareList(): Promise<void> {
    try {
      const snapshot = this.buildShareSnapshot();
      document.body.appendChild(snapshot);
      const canvas = await html2canvas(snapshot, {
        backgroundColor: '#1a1a2e',
        scale: 2,
        useCORS: true,
      });
      document.body.removeChild(snapshot);
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'my-snack-list.png';
      a.click();
    } catch (err) {
      console.error('Screenshot failed', err);
    }
  }

  private buildShareSnapshot(): HTMLElement {
    const title = this.listTitle();
    const tiers = this.tiers();
    const tierColors: Record<string, { border: string; bg: string; label: string }> = {
      'A+': { border: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)', label: '#f59e0b' },
      'A': { border: '#22c55e', bg: 'rgba(34, 197, 94, 0.12)', label: '#22c55e' },
      'B': { border: '#3b82f6', bg: 'rgba(59, 130, 246, 0.12)', label: '#3b82f6' },
      'C': { border: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)', label: '#94a3b8' },
      'F': { border: '#ef4444', bg: 'rgba(239, 68, 68, 0.12)', label: '#ef4444' },
    };
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;left:-9999px;top:0;width:600px;background:#1a1a2e;color:#e8e8e8;padding:24px;font-family:system-ui,sans-serif;box-sizing:border-box;';
    const titleEl = document.createElement('div');
    titleEl.textContent = title;
    titleEl.style.cssText = 'font-size:1.5rem;font-weight:700;margin-bottom:1rem;color:#e8e8e8;';
    wrap.appendChild(titleEl);
    for (const tierId of this.tierIds) {
      const snacks = tiers[tierId] ?? [];
      const style = tierColors[tierId] ?? tierColors['C'];
      const row = document.createElement('div');
      row.style.cssText = `display:flex;align-items:center;gap:1rem;padding:0.75rem 1rem;border-radius:10px;min-height:56px;border:2px solid ${style.border};background:${style.bg};margin-bottom:0.75rem;`;
      const label = document.createElement('span');
      label.textContent = tierId;
      label.style.cssText = `font-weight:800;font-size:1.25rem;min-width:2.5rem;color:${style.label};`;
      row.appendChild(label);
      const cards = document.createElement('div');
      cards.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.5rem;flex:1;';
      for (const snack of snacks) {
        const card = document.createElement('span');
        card.textContent = snack.name;
        card.style.cssText = 'padding:0.5rem 0.75rem;background:#16213e;border-radius:8px;font-size:0.9rem;border:1px solid rgba(255,255,255,0.1);';
        cards.appendChild(card);
      }
      row.appendChild(cards);
      wrap.appendChild(row);
    }
    return wrap;
  }
}
