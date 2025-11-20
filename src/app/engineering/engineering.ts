import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-engineering',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './engineering.html',
  styleUrls: ['./engineering.css']
})
export class EngineeringComponent {
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }
}
