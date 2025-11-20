import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-career-guidance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './career-guidance.html',  // ✅ Changed to match your file name
  styleUrls: ['./career-guidance.css']    // ✅ Changed to match your file name
})
export class CareerGuidanceComponent {
  @Output() close = new EventEmitter<void>();

  activeTab: string = 'overview';

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  // ✅ Set active tab
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  // ✅ Sample data for UI
  careerInfo = {
    services: [
      {
        icon: '🧭',
        title: 'Career Counseling',
        description:
          'Get expert advice on selecting the right career path based on your interests, skills, and market trends.'
      },
      {
        icon: '📚',
        title: 'Skill Assessment',
        description:
          'Identify your strengths and weaknesses through personalized aptitude and skill tests.'
      },
      {
        icon: '🎓',
        title: 'Education Planning',
        description:
          'Choose the best academic programs and institutions aligned with your career aspirations.'
      },
      {
        icon: '💼',
        title: 'Job Guidance',
        description:
          'Receive mentoring and resume-building tips to secure jobs in your preferred field.'
      }
    ],

    process: [
      {
        title: 'Initial Consultation',
        description:
          'Understand your background, education, and career goals through a one-on-one session.'
      },
      {
        title: 'Aptitude & Skill Assessment',
        description:
          'Evaluate your skills and personality to recommend suitable career paths.'
      },
      {
        title: 'Career Exploration',
        description:
          'Explore different industries, job roles, and growth opportunities that match your profile.'
      },
      {
        title: 'Personalized Guidance Plan',
        description:
          'Receive a step-by-step roadmap including course recommendations and career milestones.'
      },
      {
        title: 'Follow-up Sessions',
        description:
          'Get continuous mentoring and career updates for long-term growth and success.'
      }
    ],

    benefits: [
      'Personalized career roadmap tailored to your strengths and goals.',
      'Access to certified counselors and industry mentors.',
      'Detailed skill and aptitude analysis reports.',
      'Guidance on higher education and professional opportunities.',
      'Confidence and clarity in making future decisions.'
    ]
  };
}