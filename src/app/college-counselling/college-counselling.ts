import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-college-counselling',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './college-counselling.html',
  styleUrls: ['./college-counselling.css']
})
export class CollegeCounsellingComponent {
  @Output() close = new EventEmitter<void>();

  counsellingInfo = {
    overview: 'Choose the right college and course with expert guidance. Our comprehensive college counselling services help you navigate admissions, understand your options, and make informed decisions about your academic future.',
    
    services: [
      { title: 'College Selection', description: 'Personalized recommendations based on your academic profile, interests, budget, and career goals', icon: '🎯' },
      { title: 'Course Selection', description: 'Expert advice on choosing the right program that aligns with your strengths and aspirations', icon: '📚' },
      { title: 'Admission Guidance', description: 'Complete support with application process, entrance exams, and admission requirements', icon: '📝' },
      { title: 'Entrance Exam Prep', description: 'Guidance for JEE, NEET, CAT, CLAT, and other competitive entrance examinations', icon: '✍️' },
      { title: 'Document Assistance', description: 'Help with preparing SOPs, essays, recommendation letters, and application documents', icon: '📄' },
      { title: 'Scholarship Guidance', description: 'Information on scholarships, financial aid, and education loans available to students', icon: '💰' }
    ],

    categories: [
      { name: 'Engineering Colleges', description: 'IITs, NITs, IIITs, State Engineering Colleges', icon: '⚙️' },
      { name: 'Medical Colleges', description: 'AIIMS, Government & Private Medical Colleges', icon: '⚕️' },
      { name: 'Management Colleges', description: 'IIMs, ISB, Top B-Schools across India', icon: '💼' },
      { name: 'Law Colleges', description: 'NLUs, Government & Private Law Schools', icon: '⚖️' },
      { name: 'Arts & Science Colleges', description: 'Universities & Colleges for Liberal Arts, Sciences', icon: '🎨' },
      { name: 'Design & Architecture', description: 'NIDs, IITs, SPA, and Design Institutes', icon: '🏛️' }
    ],

    process: [
      { step: 1, title: 'Profile Assessment', description: 'Evaluate your academic background, interests, and goals', icon: '🧾' },
      { step: 2, title: 'College Shortlisting', description: 'Create a list of suitable colleges based on your profile', icon: '🏫' },
      { step: 3, title: 'Application Strategy', description: 'Develop a strategic plan for applications and deadlines', icon: '🗓️' },
      { step: 4, title: 'Application Support', description: 'Assist with filling forms, documents, and submissions', icon: '📄' },
      { step: 5, title: 'Interview Preparation', description: 'Mock interviews and tips for admission interviews', icon: '🎤' },
      { step: 6, title: 'Final Decision', description: 'Help you make the final choice and secure admission', icon: '✅' }
    ],

    benefits: [
      'Expert counselors with years of experience',
      'Personalized guidance tailored to your needs',
      'Access to comprehensive college database',
      'Admission process support from start to finish',
      'Entrance exam preparation strategies',
      'Financial aid and scholarship information',
      'Mock interviews and application reviews',
      'Post-admission support and guidance'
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
