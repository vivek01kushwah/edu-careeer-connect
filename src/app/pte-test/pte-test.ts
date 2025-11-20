import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pte-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pte-test.html',
  styleUrls: ['./pte-test.css']
})
export class PteTestComponent {
  @Output() close = new EventEmitter<void>();

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}
