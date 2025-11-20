import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-mbbs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-mbbs.html',
  styleUrls: ['./top-mbbs.css']
})
export class TopMBBSComponent {
  @Output() close = new EventEmitter<void>();

  topMBBSColleges = [
    { name: 'AIIMS Delhi', location: 'New Delhi', rank: 1, type: 'Government' },
    { name: 'PGIMER Chandigarh', location: 'Chandigarh', rank: 2, type: 'Government' },
    { name: 'CMC Vellore', location: 'Vellore, Tamil Nadu', rank: 3, type: 'Private' },
    { name: 'AIIMS Mumbai', location: 'Mumbai, Maharashtra', rank: 4, type: 'Government' },
    { name: 'JIPMER Puducherry', location: 'Puducherry', rank: 5, type: 'Government' },
    { name: 'BHU Varanasi', location: 'Varanasi, Uttar Pradesh', rank: 6, type: 'Government' },
    { name: 'AIIMS Jodhpur', location: 'Jodhpur, Rajasthan', rank: 7, type: 'Government' },
    { name: 'KGMC Lucknow', location: 'Lucknow, Uttar Pradesh', rank: 8, type: 'Government' },
    { name: 'MAMC Delhi', location: 'New Delhi', rank: 9, type: 'Government' },
    { name: 'AFMC Pune', location: 'Pune, Maharashtra', rank: 10, type: 'Government' }
  ];

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
  // onClose(): void {
  //   this.close.emit();
  // }
}