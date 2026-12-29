import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HistoryListComponent } from './history-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HistoryListComponent],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  num1 = '';
  operator = '+';
  num2 = '';
  history: string[] = [];
  error = '';

  calculate(): void {
    this.error = '';

    const a = parseFloat(this.num1);
    const b = parseFloat(this.num2);
    const op = this.operator.trim();

    if (Number.isNaN(a) || Number.isNaN(b)) {
      this.error = 'กรุณากรอกตัวเลขให้ถูกต้องทั้ง 2 ช่อง';
      return;
    }

    let result: number;
    switch (op) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.error = 'ไม่สามารถหารด้วย 0 ได้';
          return;
        }
        result = a / b;
        break;
      default:
        this.error = 'Operator ต้องเป็น +, -, *, หรือ / เท่านั้น';
        return;
    }

    this.history = [...this.history, `${a} ${op} ${b} = ${result}`];
  }
}