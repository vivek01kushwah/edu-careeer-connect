import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-study-canada',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './study-canada.html',
  styleUrls: ['./study-canada.css']
})
export class StudyCanadaComponent {
  @Output() close = new EventEmitter<void>();

  canadaInfo = {
    overview: 'Canada is known for its high-quality education system, multicultural environment, and welcoming immigration policies. With affordable tuition fees, excellent post-graduation work opportunities, and a pathway to permanent residency, studying in Canada offers students an exceptional blend of academic excellence and quality of life.',
    
    popularCourses: [
      'Computer Science & IT',
      'Business Administration',
      'Engineering & Technology',
      'Healthcare & Nursing',
      'Data Science & Analytics',
      'Hospitality & Tourism',
      'Environmental Studies',
      'Biotechnology',
      'Finance & Accounting',
      'Media & Communications',
      'Psychology',
      'Architecture'
    ],

    topUniversities: [
      {
        name: 'University of Toronto',
        location: 'Toronto, Ontario',
        rank: 1,
        type: 'Public'
      },
      {
        name: 'University of British Columbia',
        location: 'Vancouver, BC',
        rank: 2,
        type: 'Public'
      },
      {
        name: 'McGill University',
        location: 'Montreal, Quebec',
        rank: 3,
        type: 'Public'
      },
      {
        name: 'McMaster University',
        location: 'Hamilton, Ontario',
        rank: 4,
        type: 'Public'
      },
      {
        name: 'University of Montreal',
        location: 'Montreal, Quebec',
        rank: 5,
        type: 'Public'
      },
      {
        name: 'University of Alberta',
        location: 'Edmonton, Alberta',
        rank: 6,
        type: 'Public'
      },
      {
        name: 'University of Waterloo',
        location: 'Waterloo, Ontario',
        rank: 7,
        type: 'Public'
      },
      {
        name: 'Western University',
        location: 'London, Ontario',
        rank: 8,
        type: 'Public'
      }
    ],

    requirements: [
      {
        title: 'Academic Requirements',
        description: 'Strong GPA (65%+ for UG, 70%+ for PG)',
        icon: '📚'
      },
      {
        title: 'English Proficiency',
        description: 'IELTS (6.5+) or TOEFL (90+) or PTE',
        icon: '✍️'
      },
      {
        title: 'Financial Proof',
        description: 'CAD $10,000 + tuition for first year',
        icon: '💰'
      },
      {
        title: 'Study Permit',
        description: 'Valid passport, LOA, biometrics, medical exam',
        icon: '🛂'
      },
      {
        title: 'Statement of Purpose',
        description: 'SOP explaining study plans and career goals',
        icon: '✏️'
      },
      {
        title: 'Letters of Recommendation',
        description: '2-3 LORs from academic or professional sources',
        icon: '📄'
      }
    ],

    costs: {
      tuition: 'CAD $15,000 - $35,000 per year',
      living: 'CAD $10,000 - $15,000 per year',
      total: 'CAD $25,000 - $50,000 per year'
    },

    benefits: [
      'Affordable tuition compared to USA & UK',
      'Post-Graduation Work Permit (PGWP) for 1-3 years',
      'Pathway to Permanent Residency (PR)',
      'Work while studying (20 hrs/week, 40 hrs during breaks)',
      'Safe, multicultural, and welcoming society',
      'High quality of life and excellent healthcare',
      'Co-op programs and practical work experience',
      'Spouse can get open work permit'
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