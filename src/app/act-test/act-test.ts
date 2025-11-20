import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-act-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './act-test.html',
  styleUrls: ['./act-test.css']
})
export class ActTestComponent {
  @Output() close = new EventEmitter<void>();
  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}

