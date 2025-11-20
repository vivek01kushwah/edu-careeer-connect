import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-study-usa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './study-usa.html',
  styleUrls: ['./study-usa.css']
})
export class StudyUSAComponent {
  @Output() close = new EventEmitter<void>();

  usaInfo = {
    overview: 'The United States is home to some of the world\'s most prestigious universities and offers diverse academic programs. With cutting-edge research facilities, flexible curriculum, and excellent career opportunities, studying in the USA provides students with a world-class education and global exposure.',
    
    popularCourses: [
      'Computer Science & IT',
      'Business Administration (MBA)',
      'Engineering',
      'Data Science & Analytics',
      'Medicine & Healthcare',
      'Law',
      'Finance & Accounting',
      'Artificial Intelligence & Machine Learning',
      'Biotechnology',
      'International Relations',
      'Psychology',
      'Architecture'
    ],

    topUniversities: [
      {
        name: 'Massachusetts Institute of Technology (MIT)',
        location: 'Cambridge, Massachusetts',
        rank: 1,
        type: 'Private'
      },
      {
        name: 'Stanford University',
        location: 'Stanford, California',
        rank: 2,
        type: 'Private'
      },
      {
        name: 'Harvard University',
        location: 'Cambridge, Massachusetts',
        rank: 3,
        type: 'Private'
      },
      {
        name: 'California Institute of Technology (Caltech)',
        location: 'Pasadena, California',
        rank: 4,
        type: 'Private'
      },
      {
        name: 'University of Chicago',
        location: 'Chicago, Illinois',
        rank: 5,
        type: 'Private'
      },
      {
        name: 'Princeton University',
        location: 'Princeton, New Jersey',
        rank: 6,
        type: 'Private'
      },
      {
        name: 'Yale University',
        location: 'New Haven, Connecticut',
        rank: 7,
        type: 'Private'
      },
      {
        name: 'Columbia University',
        location: 'New York City, New York',
        rank: 8,
        type: 'Private'
      }
    ],

    requirements: [
      {
        title: 'Academic Requirements',
        description: 'Strong GPA (3.0+ for undergrad, 3.5+ for grad)',
        icon: '📚'
      },
      {
        title: 'Standardized Tests',
        description: 'SAT/ACT for UG, GRE/GMAT for PG, TOEFL/IELTS for English',
        icon: '✍️'
      },
      {
        title: 'Financial Proof',
        description: 'Bank statements showing sufficient funds (₹50L - ₹1.5Cr)',
        icon: '💰'
      },
      {
        title: 'Student Visa (F-1)',
        description: 'Valid passport, I-20 form, visa interview',
        icon: '🛂'
      },
      {
        title: 'Essays & SOP',
        description: 'Personal statement and essays for admission',
        icon: '✏️'
      },
      {
        title: 'Letters of Recommendation',
        description: '2-3 LORs from professors or employers',
        icon: '📄'
      }
    ],

    costs: {
      tuition: '$20,000 - $60,000 per year',
      living: '$10,000 - $18,000 per year',
      total: '$30,000 - $78,000 per year'
    },

    benefits: [
      'World-class education and research facilities',
      'Flexible curriculum and diverse course options',
      'Optional Practical Training (OPT) for 1-3 years',
      'Excellent career opportunities and high salaries',
      'Cultural diversity and networking opportunities',
      'Access to cutting-edge technology and innovation',
      'Scholarship and financial aid opportunities',
      'Global recognition and prestige'
    ]
  };

  activeTab: string = 'overview';

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
}