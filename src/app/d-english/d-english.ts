import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-d-english',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './d-english.html',
  styleUrls: ['./d-english.css']
})
export class DEnglishComponent {
  @Output() close = new EventEmitter<void>();

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}
