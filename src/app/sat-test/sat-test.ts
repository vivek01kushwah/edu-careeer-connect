import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sat-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sat-test.html',
  styleUrls: ['./sat-test.css']
})
export class SatTestComponent {
  @Output() close = new EventEmitter<void>();

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}
