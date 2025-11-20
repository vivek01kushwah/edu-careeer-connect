import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-study-abroad-help',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './study-abroad-help.html',
  styleUrls: ['./study-abroad-help.css']
})
export class StudyAbroadHelpComponent {
  @Output() close = new EventEmitter<void>();

  abroadInfo = {
    overview: 'Make your dream of studying abroad a reality with our comprehensive support services. From university selection to visa processing, we guide you through every step of your international education journey.',
    
    services: [
      {
        title: 'University Selection',
        description: 'Expert guidance to choose the right universities based on your profile, budget, and career goals',
        icon: '🎓'
      },
      {
        title: 'Application Support',
        description: 'Complete assistance with application forms, essays, SOPs, and recommendation letters',
        icon: '📝'
      },
      {
        title: 'Test Preparation',
        description: 'Coaching and resources for IELTS, TOEFL, GRE, GMAT, SAT, and other standardized tests',
        icon: '✍️'
      },
      {
        title: 'Visa Assistance',
        description: 'End-to-end visa application support, documentation, and interview preparation',
        icon: '🛂'
      },
      {
        title: 'Financial Guidance',
        description: 'Information on scholarships, education loans, and financial planning for studying abroad',
        icon: '💰'
      },
      {
        title: 'Pre-Departure Support',
        description: 'Guidance on accommodation, travel, insurance, and settling in your destination country',
        icon: '✈️'
      }
    ],

    countries: [
      {
        name: 'USA',
        description: 'World-class universities, diverse programs, OPT work opportunities',
        flag: '🇺🇸'
      },
      {
        name: 'UK',
        description: 'Prestigious institutions, shorter courses, post-study work visa',
        flag: '🇬🇧'
      },
      {
        name: 'Canada',
        description: 'Affordable education, PR pathways, welcoming immigration policies',
        flag: '🇨🇦'
      },
      {
        name: 'Australia',
        description: 'Quality education, work while studying, excellent lifestyle',
        flag: '🇦🇺'
      },
      {
        name: 'Germany',
        description: 'Low/no tuition fees, strong engineering programs, job opportunities',
        flag: '🇩🇪'
      },
      {
        name: 'Ireland',
        description: 'English-speaking, tech hub, post-study work opportunities',
        flag: '🇮🇪'
      }
    ],

    timeline: [
      {
        phase: '12-18 Months Before',
        tasks: ['Research universities', 'Shortlist programs', 'Prepare for entrance tests', 'Start SOP drafting']
      },
      {
        phase: '9-12 Months Before',
        tasks: ['Take standardized tests', 'Finalize university list', 'Request recommendation letters', 'Prepare documents']
      },
      {
        phase: '6-9 Months Before',
        tasks: ['Submit applications', 'Apply for scholarships', 'Prepare for interviews', 'Financial planning']
      },
      {
        phase: '3-6 Months Before',
        tasks: ['Receive offers', 'Accept admission', 'Apply for visa', 'Arrange accommodation']
      },
      {
        phase: '0-3 Months Before',
        tasks: ['Visa interview', 'Book flights', 'Attend pre-departure sessions', 'Pack and prepare']
      }
    ],

    benefits: [
      'End-to-end guidance from experts with international experience',
      'University and course selection based on your profile',
      'Application review and document preparation support',
      'Test preparation resources and strategies',
      'Visa success rate of over 95%',
      'Scholarship and financial aid assistance',
      'Pre-departure orientation and guidance',
      'Post-landing support and alumni network'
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