import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ielts-exams',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ielts-exams.html',
  styleUrls: ['./ielts-exams.css']
})
export class IeltsExamsComponent {
  @Output() close = new EventEmitter<void>();

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}
