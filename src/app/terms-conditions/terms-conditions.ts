import { Component, EventEmitter, Output, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terms-conditions.html',
  styleUrls: ['./terms-conditions.css']
})
export class TermsConditionsComponent {
  lastUpdated: string = 'October 24, 2025';

  constructor(private router: Router) {}

  // Handle ESC key press
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeModal();
  }

  closeModal(): void {
    console.log('Navigating back...');
    this.router.navigate(['']);  // 👈 navigate back to home or previous route
  }

  onOverlayClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.classList.contains('modal-overlay')) {
      this.closeModal();
    }
  }

  onContainerClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  scrollToTop(): void {
    const content = document.querySelector('.modal-body');
    if (content) {
      content.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
