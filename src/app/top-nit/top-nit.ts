import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-nits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-nit.html', // Changed to match your actual file name
  styleUrls: ['./top-nit.css']   // Changed to match your actual file name
})
export class TopNITsComponent {
  @Output() close = new EventEmitter<void>();

  topNITs = [
    { name: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu', rank: 1 },
    { name: 'NIT Karnataka', location: 'Surathkal, Karnataka', rank: 2 },
    { name: 'NIT Rourkela', location: 'Rourkela, Odisha', rank: 3 },
    { name: 'NIT Warangal', location: 'Warangal, Telangana', rank: 4 },
    { name: 'NIT Calicut', location: 'Calicut, Kerala', rank: 5 },
    { name: 'NIT Durgapur', location: 'Durgapur, West Bengal', rank: 6 },
    { name: 'NIT Allahabad', location: 'Prayagraj, Uttar Pradesh', rank: 7 },
    { name: 'NIT Jaipur', location: 'Jaipur, Rajasthan', rank: 8 },
    { name: 'NIT Kurukshetra', location: 'Kurukshetra, Haryana', rank: 9 },
    { name: 'NIT Nagpur', location: 'Nagpur, Maharashtra', rank: 10 }
  ];

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}