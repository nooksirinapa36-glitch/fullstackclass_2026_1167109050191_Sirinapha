import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-history-list',
  standalone: true,
  template: `
    <div>
      <h3>ประวัติการคำนวณ</h3>
      @if (items.length === 0) {
        <p>ยังไม่มีประวัติการคำนวณ</p>
      } @else {
        <ul>
          @for (entry of items; track $index) {
            <li>{{ entry }}</li>
          }
        </ul>
      }
    </div>
  `,
})
export class HistoryListComponent {
  @Input() items: string[] = [];
}