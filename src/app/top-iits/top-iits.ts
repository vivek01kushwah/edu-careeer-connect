import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-iits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-iits.html',
  styleUrls: ['./top-iits.css']
})
export class TopIITsComponent {
  @Output() close = new EventEmitter<void>();

  topIITs = [
    { name: 'IIT Bombay', location: 'Mumbai, Maharashtra', rank: 1 },
    { name: 'IIT Delhi', location: 'New Delhi', rank: 2 },
    { name: 'IIT Madras', location: 'Chennai, Tamil Nadu', rank: 3 },
    { name: 'IIT Kanpur', location: 'Kanpur, Uttar Pradesh', rank: 4 },
    { name: 'IIT Kharagpur', location: 'Kharagpur, West Bengal', rank: 5 },
    { name: 'IIT Roorkee', location: 'Roorkee, Uttarakhand', rank: 6 },
    { name: 'IIT Guwahati', location: 'Guwahati, Assam', rank: 7 },
    { name: 'IIT Hyderabad', location: 'Hyderabad, Telangana', rank: 8 }
  ];

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}