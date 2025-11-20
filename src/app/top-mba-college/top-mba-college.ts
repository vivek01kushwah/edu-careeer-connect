import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-mba-college',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-mba-college.html',
  styleUrls: ['./top-mba-college.css']
})
export class TopMBACollegeComponent {
  @Output() close = new EventEmitter<void>();

  activeTab: string = 'top-colleges';

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  // onClose(): void {
  //   this.close.emit();
  // }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  topMBAColleges = [
    {
      rank: 1,
      name: 'IIM Ahmedabad',
      location: 'Ahmedabad, Gujarat',
      fees: '₹25-33 Lakhs',
      avgPackage: '₹32-34 Lakhs',
      nirf: '1',
      highlights: ['Top NIRF Ranking', 'Excellent ROI', 'Global Recognition']
    },
    {
      rank: 2,
      name: 'IIM Bangalore',
      location: 'Bangalore, Karnataka',
      fees: '₹24-28 Lakhs',
      avgPackage: '₹31-33 Lakhs',
      nirf: '2',
      highlights: ['Premier B-School', 'Industry Connections', 'International Collaborations']
    },
    {
      rank: 3,
      name: 'IIM Calcutta',
      location: 'Kolkata, West Bengal',
      fees: '₹27-31 Lakhs',
      avgPackage: '₹31-34 Lakhs',
      nirf: '3',
      highlights: ['Legacy Institution', 'Strong Alumni Network', 'Research Focus']
    },
    {
      rank: 4,
      name: 'IIM Lucknow',
      location: 'Lucknow, Uttar Pradesh',
      fees: '₹19-22 Lakhs',
      avgPackage: '₹28-31 Lakhs',
      nirf: '4',
      highlights: ['Affordable Fees', 'Quality Education', 'Growing Network']
    },
    {
      rank: 5,
      name: 'IIM Indore',
      location: 'Indore, Madhya Pradesh',
      fees: '₹20-25 Lakhs',
      avgPackage: '₹25-28 Lakhs',
      nirf: '7',
      highlights: ['IPM Program', 'Modern Campus', 'Innovation Hub']
    },
    {
      rank: 6,
      name: 'IIM Kozhikode',
      location: 'Kozhikode, Kerala',
      fees: '₹20-23 Lakhs',
      avgPackage: '₹26-29 Lakhs',
      nirf: '6',
      highlights: ['Scenic Campus', 'Social Impact Focus', 'Strong Placements']
    },
    {
      rank: 7,
      name: 'FMS Delhi',
      location: 'Delhi',
      fees: '₹1-2 Lakhs',
      avgPackage: '₹26-32 Lakhs',
      nirf: '18',
      highlights: ['Best ROI in India', 'DU Affiliation', 'Delhi Location Advantage']
    },
    {
      rank: 8,
      name: 'XLRI Jamshedpur',
      location: 'Jamshedpur, Jharkhand',
      fees: '₹26-28 Lakhs',
      avgPackage: '₹28-30 Lakhs',
      nirf: '9',
      highlights: ['HR Specialization', 'Jesuit Values', 'Industry Connect']
    },
    {
      rank: 9,
      name: 'MDI Gurgaon',
      location: 'Gurgaon, Haryana',
      fees: '₹21-24 Lakhs',
      avgPackage: '₹23-26 Lakhs',
      nirf: '13',
      highlights: ['NCR Location', 'Corporate Exposure', 'International Programs']
    },
    {
      rank: 10,
      name: 'SP Jain Mumbai',
      location: 'Mumbai, Maharashtra',
      fees: '₹17-20 Lakhs',
      avgPackage: '₹22-25 Lakhs',
      nirf: '15',
      highlights: ['Mumbai Advantage', 'Finance Focus', 'Industry Projects']
    }
  ];

  admissionProcess = [
    {
      step: 1,
      title: 'Entrance Exam',
      description: 'Take CAT, XAT, GMAT, or other accepted entrance exams',
      details: ['CAT (Common Admission Test)', 'XAT (Xavier Aptitude Test)', 'GMAT (Graduate Management Admission Test)', 'CMAT, MAT, ATMA for other colleges']
    },
    {
      step: 2,
      title: 'Application',
      description: 'Fill application forms for desired colleges',
      details: ['Submit academic records', 'Work experience details', 'Statement of Purpose', 'Letters of Recommendation']
    },
    {
      step: 3,
      title: 'Shortlisting',
      description: 'Colleges shortlist candidates based on exam scores and profile',
      details: ['Academic performance', 'Work experience', 'Diversity factors', 'Exam percentile']
    },
    {
      step: 4,
      title: 'WAT/GD',
      description: 'Written Ability Test and Group Discussion rounds',
      details: ['Essay writing', 'Group discussions', 'Case study analysis', 'Current affairs knowledge']
    },
    {
      step: 5,
      title: 'Personal Interview',
      description: 'Final round with panel interview',
      details: ['Background verification', 'Career goals discussion', 'Situational questions', 'Academic knowledge test']
    },
    {
      step: 6,
      title: 'Final Selection',
      description: 'Receive admission offer and confirm enrollment',
      details: ['Merit list announcement', 'Fee payment', 'Document verification', 'Seat confirmation']
    }
  ];

  eligibilityRequirements = [
    {
      category: 'Educational Qualification',
      requirements: [
        'Bachelor\'s degree in any discipline',
        'Minimum 50% aggregate (45% for SC/ST/PwD)',
        'Final year students can also apply'
      ]
    },
    {
      category: 'Entrance Exam',
      requirements: [
        'Valid CAT/XAT/GMAT score',
        'Minimum percentile varies by college (85-99+)',
        'Some colleges accept multiple exam scores'
      ]
    },
    {
      category: 'Work Experience',
      requirements: [
        'Not mandatory for most colleges',
        'Preferred for executive MBA programs',
        'Can add weightage in selection process'
      ]
    },
    {
      category: 'Age Limit',
      requirements: [
        'No upper age limit for most colleges',
        'Executive MBA may have minimum age requirements',
        'Check specific college requirements'
      ]
    }
  ];

  specializations = [
    {
      icon: '📊',
      name: 'Finance',
      description: 'Investment banking, corporate finance, financial analysis',
      careers: ['Investment Banker', 'Financial Analyst', 'Portfolio Manager']
    },
    {
      icon: '📱',
      name: 'Marketing',
      description: 'Brand management, digital marketing, market research',
      careers: ['Brand Manager', 'Marketing Manager', 'Product Manager']
    },
    {
      icon: '👥',
      name: 'Human Resources',
      description: 'Talent management, organizational behavior, HR analytics',
      careers: ['HR Manager', 'Talent Acquisition', 'HR Business Partner']
    },
    {
      icon: '⚙️',
      name: 'Operations',
      description: 'Supply chain, logistics, operations management',
      careers: ['Operations Manager', 'Supply Chain Analyst', 'Process Manager']
    },
    {
      icon: '💡',
      name: 'Strategy & Consulting',
      description: 'Business strategy, management consulting, analytics',
      careers: ['Management Consultant', 'Strategy Analyst', 'Business Advisor']
    },
    {
      icon: '🚀',
      name: 'Entrepreneurship',
      description: 'Startup management, venture capital, innovation',
      careers: ['Entrepreneur', 'Startup Founder', 'Business Developer']
    }
  ];

  careerOpportunities = {
    sectors: [
      'Consulting (McKinsey, BCG, Bain)',
      'Investment Banking (Goldman Sachs, Morgan Stanley)',
      'FMCG (P&G, HUL, Nestle)',
      'Technology (Google, Microsoft, Amazon)',
      'E-commerce (Flipkart, Amazon India)',
      'Finance (HDFC, ICICI, Axis Bank)'
    ],
    roles: [
      'Management Consultant',
      'Product Manager',
      'Business Analyst',
      'Investment Banker',
      'Marketing Manager',
      'Operations Manager'
    ],
    packages: {
      avg: '₹15-35 Lakhs',
      top: '₹50 Lakhs - ₹1 Crore+',
      international: '$80,000 - $150,000+'
    }
  };
}