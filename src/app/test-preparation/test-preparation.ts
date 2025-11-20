import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-test-preparation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './test-preparation.html',
  styleUrls: ['./test-preparation.css']
})
export class TestPreparationComponent {
  @Output() close = new EventEmitter<void>();

  // Form data
  formData = {
    name: '',
    email: '',
    phone: '',
    selectedTest: '',
    currentLevel: '',
    targetScore: '',
    preferredMode: '',
    startDate: '',
    message: ''
  };

  // Success message flag
  showSuccessMessage = false;
  selectedTestDetails: any = null;

  // Test options
  tests = [
    {
      value: 'IELTS',
      name: 'IELTS',
      fullName: 'International English Language Testing System',
      icon: '🎓',
      description: 'Most popular English test for study abroad',
      duration: '2 hours 45 minutes',
      sections: ['Listening', 'Reading', 'Writing', 'Speaking'],
      scoreRange: '0-9 bands'
    },
    {
      value: 'TOEFL',
      name: 'TOEFL',
      fullName: 'Test of English as a Foreign Language',
      icon: '📝',
      description: 'Widely accepted English proficiency test',
      duration: '3 hours',
      sections: ['Reading', 'Listening', 'Speaking', 'Writing'],
      scoreRange: '0-120'
    },
    {
      value: 'GRE',
      name: 'GRE',
      fullName: 'Graduate Record Examination',
      icon: '🎯',
      description: 'Required for graduate school admissions',
      duration: '3 hours 45 minutes',
      sections: ['Verbal Reasoning', 'Quantitative Reasoning', 'Analytical Writing'],
      scoreRange: '260-340'
    },
    {
      value: 'GMAT',
      name: 'GMAT',
      fullName: 'Graduate Management Admission Test',
      icon: '💼',
      description: 'Essential for MBA and business programs',
      duration: '3 hours 30 minutes',
      sections: ['Analytical Writing', 'Integrated Reasoning', 'Quantitative', 'Verbal'],
      scoreRange: '200-800'
    },
    {
      value: 'SAT',
      name: 'SAT',
      fullName: 'Scholastic Assessment Test',
      icon: '📚',
      description: 'Standardized test for college admissions',
      duration: '3 hours',
      sections: ['Reading', 'Writing & Language', 'Math'],
      scoreRange: '400-1600'
    },
    {
      value: 'ACT',
      name: 'ACT',
      fullName: 'American College Testing',
      icon: '✏️',
      description: 'Alternative to SAT for US colleges',
      duration: '2 hours 55 minutes',
      sections: ['English', 'Math', 'Reading', 'Science'],
      scoreRange: '1-36'
    },
    {
      value: 'PTE',
      name: 'PTE Academic',
      fullName: 'Pearson Test of English',
      icon: '🌐',
      description: 'Computer-based English test',
      duration: '2 hours',
      sections: ['Speaking & Writing', 'Reading', 'Listening'],
      scoreRange: '10-90'
    },
    {
      value: 'Duolingo',
      name: 'Duolingo English Test',
      fullName: 'Duolingo English Test',
      icon: '🦉',
      description: 'Online English proficiency test',
      duration: '1 hour',
      sections: ['Literacy', 'Comprehension', 'Conversation', 'Production'],
      scoreRange: '10-160'
    }
  ];

  currentLevels = [
    'Beginner',
    'Elementary',
    'Intermediate',
    'Upper Intermediate',
    'Advanced',
    'Not Sure'
  ];

  preparationModes = [
    'Online Classes',
    'Offline Classes',
    'Hybrid (Online + Offline)',
    'Self-Study with Guidance',
    'One-on-One Tutoring'
  ];

  features = [
    {
      icon: '👨‍🏫',
      title: 'Expert Trainers',
      description: 'Learn from certified instructors with years of experience'
    },
    {
      icon: '📖',
      title: 'Comprehensive Materials',
      description: 'Access to latest study materials and practice tests'
    },
    {
      icon: '💻',
      title: 'Online Platform',
      description: 'Study anytime, anywhere with our digital learning platform'
    },
    {
      icon: '📊',
      title: 'Progress Tracking',
      description: 'Monitor your improvement with detailed analytics'
    },
    {
      icon: '🎯',
      title: 'Score Guarantee',
      description: 'Achieve your target score or get additional classes free'
    },
    {
      icon: '🤝',
      title: 'Personal Mentoring',
      description: 'One-on-one guidance to address your specific needs'
    }
  ];

  successStories = [
    {
      name: 'Priya Sharma',
      test: 'IELTS',
      score: '8.5 Bands',
      image: '👩‍🎓',
      testimonial: 'The structured approach and mock tests helped me achieve my target score!'
    },
    {
      name: 'Rahul Patel',
      test: 'GRE',
      score: '328/340',
      image: '👨‍🎓',
      testimonial: 'Excellent coaching with personalized attention. Highly recommended!'
    },
    {
      name: 'Anjali Singh',
      test: 'TOEFL',
      score: '115/120',
      image: '👩‍💼',
      testimonial: 'The practice sessions and feedback were invaluable for my preparation.'
    }
  ];

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  onTestSelect(testValue: string): void {
    this.formData.selectedTest = testValue;
    this.selectedTestDetails = this.tests.find(test => test.value === testValue);
  }

  onSubmit(): void {
    // Validate form
    if (this.formData.name && this.formData.email && this.formData.phone && this.formData.selectedTest) {
      console.log('Test Preparation Form Submitted:', this.formData);
      
      // Show success message
      this.showSuccessMessage = true;

      // Reset form after 3 seconds and close modal
      setTimeout(() => {
        this.resetForm();
        this.showSuccessMessage = false;
        this.onClose();
      }, 3000);
    } else {
      alert('Please fill in all required fields (Name, Email, Phone, and Select a Test)');
    }
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      selectedTest: '',
      currentLevel: '',
      targetScore: '',
      preferredMode: '',
      startDate: '',
      message: ''
    };
    this.selectedTestDetails = null;
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}