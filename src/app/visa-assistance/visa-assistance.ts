import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-visa-assistance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visa-assistance.html',
  styleUrls: ['./visa-assistance.css']
})
export class VisaAssistanceComponent {
  @Output() close = new EventEmitter<void>();

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}