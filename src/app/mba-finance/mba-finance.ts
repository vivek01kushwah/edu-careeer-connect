import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mba-finance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mba-finance.html',
  styleUrls: ['./mba-finance.css']
})
export class MbaFinanceComponent {
  @Output() closeModal = new EventEmitter<void>();

  activeTab: string = 'overview';
  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  // close(): void {
  //   this.closeModal.emit();
  // }
}