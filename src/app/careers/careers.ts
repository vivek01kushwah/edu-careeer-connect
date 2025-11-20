import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  icon: string;
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

interface TeamCulture {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './careers.html',
  styleUrls: ['./careers.css']
})
export class CareersComponent implements OnInit {
  @Output() close = new EventEmitter<void>();

  selectedJob: JobOpening | null = null;

  benefits: Benefit[] = [
    {
      icon: '💰',
      title: 'Competitive Salary',
      description: 'Industry-leading compensation packages with performance bonuses'
    },
    {
      icon: '🏥',
      title: 'Health Insurance',
      description: 'Comprehensive medical, dental, and vision coverage for you and family'
    },
    {
      icon: '🏖️',
      title: 'Flexible Time Off',
      description: 'Generous PTO, sick leave, and work-life balance support'
    },
    {
      icon: '🎓',
      title: 'Learning & Development',
      description: 'Professional development budget and continuous learning opportunities'
    },
    {
      icon: '🏡',
      title: 'Remote Work',
      description: 'Hybrid and remote work options with flexible schedules'
    },
    {
      icon: '🚀',
      title: 'Career Growth',
      description: 'Clear career paths with mentorship and advancement opportunities'
    }
  ];

  coreValues: CoreValue[] = [
    {
      icon: '🎯',
      title: 'Mission-Driven',
      description: 'Make a real impact on students lives and education access'
    },
    {
      icon: '🤝',
      title: 'Collaborative',
      description: 'Work with passionate team members who support each other'
    },
    {
      icon: '💡',
      title: 'Innovative',
      description: 'Bring fresh ideas and contribute to cutting-edge solutions'
    },
    {
      icon: '🌟',
      title: 'Growth-Oriented',
      description: 'Continuous learning and personal development culture'
    }
  ];

  teamCulture: TeamCulture[] = [
    {
      icon: '🎉',
      title: 'Team Events',
      description: 'Regular team outings, celebrations, and bonding activities'
    },
    {
      icon: '🎮',
      title: 'Fun Workspace',
      description: 'Modern office with game rooms, relaxation zones, and amenities'
    },
    {
      icon: '🍕',
      title: 'Free Meals',
      description: 'Complimentary snacks, beverages, and catered lunches'
    },
    {
      icon: '🏆',
      title: 'Recognition',
      description: 'Employee appreciation programs and performance rewards'
    }
  ];

  jobOpenings: JobOpening[] = [
    {
      id: 'job-1',
      title: 'Senior Education Counselor',
      department: 'Counseling',
      location: 'Indore / Remote',
      type: 'Full-time',
      experience: '3-5 years',
      icon: '🎓',
      description: 'Guide students through their educational journey with personalized counseling and career guidance.',
      requirements: [
        'Bachelor\'s degree in Education, Psychology, or related field',
        '3+ years of experience in academic counseling',
        'Strong knowledge of international education systems',
        'Excellent communication and interpersonal skills',
        'Experience with CRM and counseling software'
      ],
      responsibilities: [
        'Provide one-on-one counseling to students',
        'Guide students through university selection process',
        'Conduct career assessment and aptitude tests',
        'Maintain relationships with partner universities',
        'Track and report student progress'
      ]
    },
    {
      id: 'job-2',
      title: 'Full Stack Developer',
      department: 'Technology',
      location: 'Indore / Hybrid',
      type: 'Full-time',
      experience: '2-4 years',
      icon: '💻',
      description: 'Build and maintain innovative web applications that help students achieve their educational goals.',
      requirements: [
        'Strong proficiency in Angular and Node.js',
        'Experience with MongoDB, PostgreSQL',
        'Knowledge of RESTful APIs and microservices',
        'Familiarity with cloud platforms (AWS/Azure)',
        'Understanding of Agile methodologies'
      ],
      responsibilities: [
        'Develop and maintain web applications',
        'Write clean, maintainable code',
        'Collaborate with designers and product managers',
        'Optimize application performance',
        'Participate in code reviews and testing'
      ]
    },
    {
      id: 'job-3',
      title: 'Digital Marketing Manager',
      department: 'Marketing',
      location: 'Indore / Remote',
      type: 'Full-time',
      experience: '3-6 years',
      icon: '📱',
      description: 'Lead digital marketing strategies to reach and engage students across multiple channels.',
      requirements: [
        'Bachelor\'s degree in Marketing or related field',
        'Proven experience in digital marketing',
        'Strong understanding of SEO, SEM, and social media',
        'Experience with Google Analytics and marketing tools',
        'Excellent content creation and copywriting skills'
      ],
      responsibilities: [
        'Develop and execute digital marketing campaigns',
        'Manage social media presence and engagement',
        'Analyze campaign performance and ROI',
        'Coordinate with content and design teams',
        'Stay updated on digital marketing trends'
      ]
    },
    {
      id: 'job-4',
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Indore / Hybrid',
      type: 'Full-time',
      experience: '2-4 years',
      icon: '🎨',
      description: 'Create intuitive and beautiful user experiences that make education accessible to everyone.',
      requirements: [
        'Portfolio showcasing UI/UX design work',
        'Proficiency in Figma, Adobe XD, or Sketch',
        'Strong understanding of design principles',
        'Experience with user research and testing',
        'Knowledge of responsive design and accessibility'
      ],
      responsibilities: [
        'Design user interfaces for web and mobile',
        'Conduct user research and usability testing',
        'Create wireframes, prototypes, and mockups',
        'Collaborate with developers and stakeholders',
        'Maintain design system and guidelines'
      ]
    },
    {
      id: 'job-5',
      title: 'Content Writer',
      department: 'Content',
      location: 'Remote',
      type: 'Full-time',
      experience: '1-3 years',
      icon: '✍️',
      description: 'Create engaging content that informs and inspires students on their educational journey.',
      requirements: [
        'Excellent writing and editing skills',
        'Experience in educational or EdTech content',
        'Strong research and analytical abilities',
        'SEO knowledge and content optimization',
        'Ability to write for different audiences'
      ],
      responsibilities: [
        'Write blog posts, articles, and guides',
        'Create educational content for students',
        'Optimize content for SEO',
        'Collaborate with marketing team',
        'Edit and proofread content'
      ]
    },
    {
      id: 'job-6',
      title: 'Business Development Executive',
      department: 'Sales',
      location: 'Indore',
      type: 'Full-time',
      experience: '2-5 years',
      icon: '📊',
      description: 'Build partnerships with universities and expand our network of educational opportunities.',
      requirements: [
        'Bachelor\'s degree in Business or related field',
        'Proven sales and negotiation experience',
        'Strong networking and relationship building skills',
        'Understanding of education industry',
        'Excellent presentation skills'
      ],
      responsibilities: [
        'Identify and pursue partnership opportunities',
        'Negotiate contracts with universities',
        'Build and maintain client relationships',
        'Meet sales targets and KPIs',
        'Attend education fairs and conferences'
      ]
    }
  ];

  ngOnInit(): void {
  }

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openJobDetails(job: JobOpening): void {
    this.selectedJob = job;
  }

  closeJobDetails(): void {
    this.selectedJob = null;
  }

  applyForJob(job: JobOpening): void {
    console.log('Applying for:', job.title);
    // Add your job application logic here
    alert(`Application process for ${job.title} will open soon!`);
  }
}