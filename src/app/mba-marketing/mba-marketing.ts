import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mba-marketing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mba-marketing.html',
  styleUrls: ['./mba-marketing.css']
})
export class MBAMarketingComponent {
  @Output() close = new EventEmitter<void>();

  activeTab: string = 'overview';

  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  overview = {
    description: 'MBA in Marketing is a specialized postgraduate program focusing on brand management, consumer behavior, digital marketing, market research, and strategic marketing. It prepares students for leadership roles in marketing across various industries.',
    duration: '2 Years (Full-time)',
    eligibility: 'Bachelor\'s degree with 50% marks + CAT/XAT/GMAT',
    avgFees: '₹8-25 Lakhs',
    avgSalary: '₹6-15 Lakhs per annum'
  };

  topColleges = [
    {
      name: 'IIM Ahmedabad',
      location: 'Ahmedabad, Gujarat',
      fees: '₹25 Lakhs',
      avgPackage: '₹32 Lakhs',
      speciality: 'Brand Management & Digital Marketing'
    },
    {
      name: 'IIM Bangalore',
      location: 'Bangalore, Karnataka',
      fees: '₹24 Lakhs',
      avgPackage: '₹31 Lakhs',
      speciality: 'Marketing Analytics & Strategy'
    },
    {
      name: 'IIM Calcutta',
      location: 'Kolkata, West Bengal',
      fees: '₹27 Lakhs',
      avgPackage: '₹30 Lakhs',
      speciality: 'Consumer Behavior & Research'
    },
    {
      name: 'XLRI Jamshedpur',
      location: 'Jamshedpur, Jharkhand',
      fees: '₹26 Lakhs',
      avgPackage: '₹28 Lakhs',
      speciality: 'Strategic Marketing Management'
    },
    {
      name: 'FMS Delhi',
      location: 'Delhi',
      fees: '₹1.92 Lakhs',
      avgPackage: '₹28 Lakhs',
      speciality: 'Best ROI - Marketing Specialization'
    },
    {
      name: 'NMIMS Mumbai',
      location: 'Mumbai, Maharashtra',
      fees: '₹21 Lakhs',
      avgPackage: '₹19 Lakhs',
      speciality: 'Digital Marketing & Analytics'
    },
    {
      name: 'SP Jain Mumbai',
      location: 'Mumbai, Maharashtra',
      fees: '₹18 Lakhs',
      avgPackage: '₹23 Lakhs',
      speciality: 'International Marketing Focus'
    },
    {
      name: 'MICA Ahmedabad',
      location: 'Ahmedabad, Gujarat',
      fees: '₹20 Lakhs',
      avgPackage: '₹18 Lakhs',
      speciality: 'Marketing Communications & Advertising'
    }
  ];

  coreSubjects = [
    {
      icon: '📊',
      name: 'Marketing Management',
      topics: ['Marketing Strategy', 'Product Management', 'Brand Positioning', 'Marketing Mix (4Ps)']
    },
    {
      icon: '🧠',
      name: 'Consumer Behavior',
      topics: ['Buying Behavior', 'Consumer Psychology', 'Decision Making Process', 'Market Segmentation']
    },
    {
      icon: '💻',
      name: 'Digital Marketing',
      topics: ['SEO/SEM', 'Social Media Marketing', 'Content Marketing', 'Email Marketing']
    },
    {
      icon: '📈',
      name: 'Marketing Analytics',
      topics: ['Data Analysis', 'Market Research', 'Predictive Analytics', 'Marketing Metrics']
    },
    {
      icon: '🎯',
      name: 'Brand Management',
      topics: ['Brand Strategy', 'Brand Equity', 'Brand Identity', 'Brand Communication']
    },
    {
      icon: '📱',
      name: 'Advertising & Promotion',
      topics: ['Integrated Marketing Communications', 'Media Planning', 'Creative Strategy', 'Campaign Management']
    },
    {
      icon: '🌐',
      name: 'International Marketing',
      topics: ['Global Markets', 'Cross-cultural Marketing', 'Export Marketing', 'International Trade']
    },
    {
      icon: '🔍',
      name: 'Market Research',
      topics: ['Research Methodology', 'Survey Design', 'Data Collection', 'Competitive Analysis']
    }
  ];

  careerRoles = [
    {
      title: 'Brand Manager',
      description: 'Develop and execute brand strategies, manage brand positioning, and ensure brand consistency',
      salary: '₹8-18 Lakhs',
      companies: ['P&G', 'HUL', 'ITC', 'Nestle']
    },
    {
      title: 'Marketing Manager',
      description: 'Plan marketing campaigns, manage marketing budgets, and coordinate with cross-functional teams',
      salary: '₹7-15 Lakhs',
      companies: ['Amazon', 'Flipkart', 'Google', 'Microsoft']
    },
    {
      title: 'Product Manager',
      description: 'Manage product lifecycle, conduct market research, and develop go-to-market strategies',
      salary: '₹10-25 Lakhs',
      companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart']
    },
    {
      title: 'Digital Marketing Manager',
      description: 'Manage digital campaigns, SEO/SEM strategies, social media, and online advertising',
      salary: '₹6-14 Lakhs',
      companies: ['Meta', 'Google', 'Adobe', 'Razorpay']
    },
    {
      title: 'Market Research Analyst',
      description: 'Conduct market studies, analyze consumer trends, and provide insights for decision-making',
      salary: '₹5-12 Lakhs',
      companies: ['Nielsen', 'Kantar', 'IMRB', 'GfK']
    },
    {
      title: 'Sales & Marketing Head',
      description: 'Lead sales teams, develop marketing strategies, and achieve revenue targets',
      salary: '₹12-30 Lakhs',
      companies: ['FMCG', 'Pharma', 'Retail', 'Banking']
    },
    {
      title: 'Advertising Manager',
      description: 'Create advertising campaigns, manage creative teams, and work with ad agencies',
      salary: '₹7-16 Lakhs',
      companies: ['Ogilvy', 'Dentsu', 'Publicis', 'WPP']
    },
    {
      title: 'Content Marketing Specialist',
      description: 'Develop content strategy, create engaging content, and manage content distribution',
      salary: '₹5-12 Lakhs',
      companies: ['Startups', 'Tech Companies', 'Media Houses']
    }
  ];

  industries = [
    {
      icon: '🛒',
      name: 'FMCG',
      description: 'Fast-moving consumer goods companies like HUL, P&G, Nestle',
      opportunities: 'High demand for brand managers and marketing professionals'
    },
    {
      icon: '💻',
      name: 'Technology',
      description: 'Tech giants and startups focusing on digital products',
      opportunities: 'Product management, growth marketing, digital strategy roles'
    },
    {
      icon: '🛍️',
      name: 'E-commerce',
      description: 'Online retail platforms like Amazon, Flipkart, Myntra',
      opportunities: 'Performance marketing, category management, customer acquisition'
    },
    {
      icon: '📱',
      name: 'Telecom',
      description: 'Mobile network operators and telecom service providers',
      opportunities: 'Brand management, product launches, customer retention'
    },
    {
      icon: '🏦',
      name: 'Banking & Finance',
      description: 'Banks, fintech companies, insurance providers',
      opportunities: 'Financial product marketing, customer acquisition, digital banking'
    },
    {
      icon: '🎬',
      name: 'Media & Entertainment',
      description: 'TV channels, OTT platforms, production houses',
      opportunities: 'Content marketing, audience engagement, brand partnerships'
    }
  ];

  skillsRequired = [
    {
      category: 'Analytical Skills',
      skills: ['Data Analysis', 'Market Research', 'Consumer Insights', 'ROI Measurement']
    },
    {
      category: 'Creative Skills',
      skills: ['Campaign Development', 'Content Creation', 'Storytelling', 'Visual Communication']
    },
    {
      category: 'Digital Skills',
      skills: ['SEO/SEM', 'Social Media', 'Google Analytics', 'Email Marketing Tools']
    },
    {
      category: 'Communication Skills',
      skills: ['Presentation', 'Copywriting', 'Negotiation', 'Stakeholder Management']
    },
    {
      category: 'Strategic Skills',
      skills: ['Strategic Planning', 'Brand Strategy', 'Competitive Analysis', 'Market Positioning']
    },
    {
      category: 'Technical Skills',
      skills: ['Marketing Automation', 'CRM Tools', 'Analytics Platforms', 'Design Software']
    }
  ];

  admissionProcess = [
    {
      step: 'Entrance Exam',
      description: 'Appear for CAT, XAT, GMAT, CMAT, or MAT',
      timeline: 'November - February'
    },
    {
      step: 'Application',
      description: 'Fill application forms for desired B-schools',
      timeline: 'December - March'
    },
    {
      step: 'Shortlisting',
      description: 'Get shortlisted based on exam scores and profile',
      timeline: 'January - April'
    },
    {
      step: 'GD/WAT',
      description: 'Group Discussion and Written Ability Test rounds',
      timeline: 'February - May'
    },
    {
      step: 'Personal Interview',
      description: 'Face-to-face interview with selection panel',
      timeline: 'March - June'
    },
    {
      step: 'Final Selection',
      description: 'Receive admission offer and complete enrollment',
      timeline: 'April - July'
    }
  ];
}