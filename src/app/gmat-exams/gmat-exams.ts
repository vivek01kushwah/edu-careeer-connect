import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-gmat-exams',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gmat-exams.html',
  styleUrls: ['./gmat-exams.css']
})
export class GmatExamsComponent {
  @Output() close = new EventEmitter<void>();

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onClose();
    }
  }
}