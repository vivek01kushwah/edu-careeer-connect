import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-career-counselling',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './career-counselling.html',
  styleUrls: ['./career-counselling.css']
})
export class CareerCounsellingComponent {
  @Output() close = new EventEmitter<void>();

  // Form data
  formData = {
    name: '',
    email: '',
    phone: '',
    education: '',
    interests: '',
    preferredDestination: '',
    message: ''
  };

  // Success message flag
  showSuccessMessage = false;

  educationLevels = [
    'High School',
    '12th Grade',
    'Undergraduate',
    'Graduate',
    'Post Graduate',
    'PhD'
  ];

  destinations = [
    'USA',
    'UK',
    'Canada',
    'Australia',
    'Germany',
    'New Zealand',
    'Ireland',
    'Not Sure Yet'
  ];

  services = [
    {
      icon: '🎯',
      title: 'Personalized Guidance',
      description: 'One-on-one counseling sessions tailored to your academic goals and career aspirations.'
    },
    {
      icon: '🌍',
      title: 'Study Abroad Planning',
      description: 'Expert advice on choosing the right country, university, and program for your future.'
    },
    {
      icon: '📊',
      title: 'Career Assessment',
      description: 'Comprehensive evaluation of your skills, interests, and potential career paths.'
    },
    {
      icon: '📚',
      title: 'Course Selection',
      description: 'Help you select the perfect course that aligns with your career objectives.'
    },
    {
      icon: '💼',
      title: 'Industry Insights',
      description: 'Latest trends and job market analysis to make informed career decisions.'
    },
    {
      icon: '🎓',
      title: 'Scholarship Guidance',
      description: 'Information on scholarships, financial aid, and funding opportunities.'
    }
  ];

  benefits = [
    {
      icon: '✓',
      title: 'Expert Counselors',
      description: 'Experienced professionals with in-depth knowledge of global education systems'
    },
    {
      icon: '✓',
      title: 'Proven Track Record',
      description: '10,000+ students successfully placed in top universities worldwide'
    },
    {
      icon: '✓',
      title: 'Free Consultation',
      description: 'First session is completely free with no obligations'
    },
    {
      icon: '✓',
      title: 'Ongoing Support',
      description: 'Continuous guidance from application to admission and beyond'
    }
  ];

  // constructor() {}

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  onSubmit(): void {
    // Validate form
    if (this.formData.name && this.formData.email && this.formData.phone) {
      console.log('Career Counselling Form Submitted:', this.formData);
      
      // Show success message
      this.showSuccessMessage = true;

      // Reset form after 3 seconds and close modal
      setTimeout(() => {
        this.resetForm();
        this.showSuccessMessage = false;
        this.onClose();
      }, 3000);
    } else {
      alert('Please fill in all required fields (Name, Email, Phone)');
    }
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      education: '',
      interests: '',
      preferredDestination: '',
      message: ''
    };
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
//   ngOnInit(): void {
//     window.scrollTo({ top: 0, behavior: 'smooth' }); // 👈 scroll to top on load
//   }
}