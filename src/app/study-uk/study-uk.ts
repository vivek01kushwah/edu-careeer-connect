import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-study-uk',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './study-uk.html',
  styleUrls: ['./study-uk.css']
})
export class StudyUKComponent {
  @Output() close = new EventEmitter<void>();

  ukInfo = {
    overview: 'The United Kingdom is renowned for its prestigious universities, rich academic heritage, and world-class education system. With shorter course durations, excellent research opportunities, and post-study work options, studying in the UK offers students an exceptional educational experience combined with cultural diversity.',
    
    popularCourses: [
      'Business & Management',
      'Computer Science & IT',
      'Engineering & Technology',
      'Medicine & Healthcare',
      'Law',
      'Finance & Accounting',
      'Data Science & Analytics',
      'Psychology',
      'International Relations',
      'Architecture',
      'Fashion Design',
      'Media & Communications'
    ],

    topUniversities: [
      {
        name: 'University of Oxford',
        location: 'Oxford, England',
        rank: 1,
        type: 'Public'
      },
      {
        name: 'University of Cambridge',
        location: 'Cambridge, England',
        rank: 2,
        type: 'Public'
      },
      {
        name: 'Imperial College London',
        location: 'London, England',
        rank: 3,
        type: 'Public'
      },
      {
        name: 'University College London (UCL)',
        location: 'London, England',
        rank: 4,
        type: 'Public'
      },
      {
        name: 'London School of Economics (LSE)',
        location: 'London, England',
        rank: 5,
        type: 'Public'
      },
      {
        name: 'University of Edinburgh',
        location: 'Edinburgh, Scotland',
        rank: 6,
        type: 'Public'
      },
      {
        name: 'King\'s College London',
        location: 'London, England',
        rank: 7,
        type: 'Public'
      },
      {
        name: 'University of Manchester',
        location: 'Manchester, England',
        rank: 8,
        type: 'Public'
      }
    ],

    requirements: [
      {
        title: 'Academic Requirements',
        description: 'Strong GPA (60%+ for UG, 65%+ for PG)',
        icon: '📚'
      },
      {
        title: 'English Proficiency',
        description: 'IELTS (6.0-7.0) or TOEFL (80-100)',
        icon: '✍️'
      },
      {
        title: 'Financial Proof',
        description: 'Bank statements showing £18,000-£30,000 per year',
        icon: '💰'
      },
      {
        title: 'Student Visa (Tier 4)',
        description: 'Valid passport, CAS letter, TB test, visa application',
        icon: '🛂'
      },
      {
        title: 'Personal Statement',
        description: 'SOP explaining your academic goals and motivation',
        icon: '✏️'
      },
      {
        title: 'Letters of Recommendation',
        description: '1-2 LORs from professors or employers',
        icon: '📄'
      }
    ],

    costs: {
      tuition: '£10,000 - £38,000 per year',
      living: '£12,000 - £15,000 per year',
      total: '£22,000 - £53,000 per year'
    },

    benefits: [
      'Shorter course duration (3 years UG, 1 year PG)',
      'World-renowned universities and quality education',
      'Post-Study Work Visa (2 years, 3 years for PhD)',
      'Work while studying (20 hours/week)',
      'Rich cultural heritage and diverse student community',
      'Gateway to Europe and global opportunities',
      'Research excellence and cutting-edge facilities',
      'Globally recognized degrees'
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