import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { Router } from '@angular/router';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
  bio: string;
  longBio: string;
  expertise: string[];
  achievements: string[];
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
  quote: string;
}

interface Department {
  name: string;
  icon: string;
  color: string;
}

interface Statistic {
  icon: string;
  value: string;
  label: string;
  color: string;
}

@Component({
  selector: 'app-our-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-team.html',
  styleUrls: ['./our-team.css']
})
export class OurTeamComponent implements OnInit {
  @Output() close = new EventEmitter<void>();

  selectedMember: TeamMember | null = null;
  selectedDepartment: string = 'All';

  statistics: Statistic[] = [
    { icon: '👥', value: '50+', label: 'Team Members', color: '#3498db' },
    { icon: '🌍', value: '15+', label: 'Countries', color: '#e74c3c' },
    { icon: '🎓', value: '200+', label: 'Years Combined Experience', color: '#16a085' },
    { icon: '⭐', value: '98%', label: 'Employee Satisfaction', color: '#f39c12' }
  ];

  departments: Department[] = [
    { name: 'All', icon: '🏢', color: '#2c3e50' },
    { name: 'Leadership', icon: '👔', color: '#3498db' },
    { name: 'Counseling', icon: '🎓', color: '#e74c3c' },
    { name: 'Technology', icon: '💻', color: '#16a085' },
    { name: 'Marketing', icon: '📱', color: '#f39c12' },
    { name: 'Operations', icon: '⚙️', color: '#9b59b6' }
  ];

  teamMembers: TeamMember[] = [
    // Leadership Team
    {
      id: 'tm-1',
      name: 'Neeraj Kumar',
      role: 'Founder & CEO',
      department: 'Leadership',
      image: '👨‍💼',
      bio: 'Visionary leader with 15+ years in education consulting',
      longBio: 'Neeraj founded EduCareer Connect with a vision to democratize access to quality education. With over 15 years of experience in education consulting and career guidance, he has helped thousands of students achieve their academic dreams. His expertise spans international admissions, career counseling, and educational technology.',
      expertise: ['Strategic Planning', 'Education Policy', 'Leadership', 'Business Development'],
      achievements: [
        'Founded EduCareer Connect in 2020',
        'Helped 10,000+ students get admitted to top universities',
        'Featured speaker at 20+ education conferences',
        'Alumni of IIM Ahmedabad'
      ],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'neeraj@educareer.com'
      },
      quote: 'Education is the most powerful tool to change the world, and we are here to make it accessible to everyone.'
    },
    {
      id: 'tm-2',
      name: 'Sandeep Kumar',
      role: 'Co-Founder & COO',
      department: 'Leadership',
      image: '👨‍💼',
      bio: 'Operations expert specializing in process optimization',
      longBio: 'Sandeep brings extensive experience in operations management and process optimization. He ensures that EduCareer Connect runs smoothly and efficiently, delivering exceptional service to students. His focus on data-driven decision making has helped scale the organization rapidly.',
      expertise: ['Operations Management', 'Process Optimization', 'Data Analytics', 'Team Building'],
      achievements: [
        'Scaled operations to serve 50+ countries',
        'Implemented AI-driven counseling platform',
        'Reduced response time by 70%',
        'Built a team of 50+ professionals'
      ],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sandeep@educareer.com'
      },
      quote: 'Excellence in operations translates to exceptional student experiences.'
    },
    // Technology Team
    {
      id: 'tm-3',
      name: 'Abhishek Gupta',
      role: 'Technology Lead',
      department: 'Technology',
      image: '👨‍💻',
      bio: 'Full-stack developer passionate about EdTech innovation',
      longBio: 'Abhishek leads the technology team at EduCareer Connect, building innovative solutions that simplify the college admission process. With expertise in full-stack development and AI/ML, he has created the intelligent college predictor and automated counseling systems.',
      expertise: ['Full-Stack Development', 'AI/ML', 'Cloud Architecture', 'System Design'],
      achievements: [
        'Built AI-powered college predictor',
        'Developed automated counseling platform',
        'Reduced system downtime to 99.9% uptime',
        'Led team of 10+ developers'
      ],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'abhishek@educareer.com'
      },
      quote: 'Technology should empower, not complicate. We build solutions that work for everyone.'
    },
    {
      id: 'tm-4',
      name: 'Vivek Kushwah',
      role: 'Technology Lead',
      department: 'Technology',
      image: '👨‍💻',
      bio: 'Full-stack developer passionate about EdTech innovation',
      longBio: 'Vivek specializes in backend development and system architecture. He has been instrumental in building scalable, secure systems that handle thousands of concurrent users. His expertise in database optimization and API design ensures smooth platform performance.',
      expertise: ['Backend Development', 'Database Design', 'API Development', 'Security'],
      achievements: [
        'Optimized database queries for 10x performance',
        'Built RESTful APIs serving 1M+ requests daily',
        'Implemented robust security protocols',
        'Mentored 5+ junior developers'
      ],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'vivek@educareer.com'
      },
      quote: 'Great software is invisible. It just works.'
    },
    // Counseling Team
    {
      id: 'tm-5',
      name: 'Dr. Priya Sharma',
      role: 'Head of Counseling',
      department: 'Counseling',
      image: '👩‍🎓',
      bio: 'PhD in Education with 12+ years counseling experience',
      longBio: 'Dr. Priya leads the counseling team with her extensive academic background and practical experience. She has guided over 2,000 students personally and developed counseling frameworks used across the organization.',
      expertise: ['Career Counseling', 'Psychology', 'Education Planning', 'Student Assessment'],
      achievements: [
        'PhD in Educational Psychology',
        'Counseled 2,000+ students',
        'Developed proprietary assessment tools',
        '95% student satisfaction rate'
      ],
      social: {
        linkedin: '#',
        email: 'priya@educareer.com'
      },
      quote: 'Every student has unique potential. Our job is to help them discover and achieve it.'
    },
    {
      id: 'tm-6',
      name: 'Rahul Verma',
      role: 'Senior Counselor - Engineering',
      department: 'Counseling',
      image: '👨‍🏫',
      bio: 'Engineering admissions specialist',
      longBio: 'Rahul specializes in engineering and technology program admissions. With deep connections to top engineering schools worldwide, he provides insider insights and strategic guidance to aspiring engineers.',
      expertise: ['Engineering Admissions', 'STEM Programs', 'Scholarship Guidance', 'Test Prep'],
      achievements: [
        'Helped 500+ students get into top engineering schools',
        'Partnership with 50+ engineering universities',
        'Average scholarship value: $15,000 per student',
        'IIT Delhi alumnus'
      ],
      social: {
        linkedin: '#',
        email: 'rahul@educareer.com'
      },
      quote: 'Engineering is about solving problems. Let me help you engineer your path to success.'
    },
    {
      id: 'tm-7',
      name: 'Anjali Mehta',
      role: 'Senior Counselor - MBA',
      department: 'Counseling',
      image: '👩‍💼',
      bio: 'MBA admissions expert with top B-school connections',
      longBio: 'Anjali brings her experience from top business schools to help students navigate MBA admissions. Her expertise in crafting compelling applications has resulted in acceptances to Harvard, Stanford, Wharton, and other elite programs.',
      expertise: ['MBA Admissions', 'Essay Writing', 'Interview Prep', 'Career Transition'],
      achievements: [
        'Harvard MBA graduate',
        '300+ successful MBA placements',
        '20+ admits to M7 schools annually',
        'GMAT score improvement avg: 50 points'
      ],
      social: {
        linkedin: '#',
        email: 'anjali@educareer.com'
      },
      quote: 'An MBA is not just a degree, it\'s a transformation. Let\'s make yours remarkable.'
    },
    // Marketing Team
    {
      id: 'tm-8',
      name: 'Karan Singh',
      role: 'Marketing Director',
      department: 'Marketing',
      image: '👨‍💻',
      bio: 'Digital marketing strategist with EdTech expertise',
      longBio: 'Karan leads marketing efforts with innovative digital strategies. His campaigns have reached millions of students and established EduCareer Connect as a trusted brand in education consulting.',
      expertise: ['Digital Marketing', 'Brand Strategy', 'Content Marketing', 'SEO/SEM'],
      achievements: [
        'Grew social media following to 500K+',
        'Increased organic traffic by 300%',
        'Launched 50+ successful campaigns',
        'ROI improvement of 250%'
      ],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'karan@educareer.com'
      },
      quote: 'Marketing is storytelling. We tell stories that change lives.'
    },
    {
      id: 'tm-9',
      name: 'Sneha Patel',
      role: 'Content Marketing Manager',
      department: 'Marketing',
      image: '👩‍💻',
      bio: 'Content creator passionate about education stories',
      longBio: 'Sneha creates compelling content that educates and inspires. Her blog posts, guides, and success stories have helped thousands of students make informed decisions about their education.',
      expertise: ['Content Writing', 'SEO', 'Social Media', 'Brand Storytelling'],
      achievements: [
        'Published 500+ educational articles',
        'Content viewed by 2M+ students',
        'Increased blog traffic by 400%',
        'Award-winning content creator'
      ],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sneha@educareer.com'
      },
      quote: 'Words have power. We use them to empower students worldwide.'
    },
    // Operations Team
    {
      id: 'tm-10',
      name: 'Amit Desai',
      role: 'Operations Manager',
      department: 'Operations',
      image: '👨‍💼',
      bio: 'Process optimization expert',
      longBio: 'Amit manages day-to-day operations ensuring smooth service delivery. His focus on process improvement and quality assurance has significantly enhanced customer satisfaction.',
      expertise: ['Operations Management', 'Quality Assurance', 'Process Improvement', 'Team Coordination'],
      achievements: [
        'Implemented ISO 9001 quality standards',
        'Reduced processing time by 50%',
        'Improved customer satisfaction to 98%',
        'Trained 30+ team members'
      ],
      social: {
        linkedin: '#',
        email: 'amit@educareer.com'
      },
      quote: 'Excellence is in the details. We perfect every step of the journey.'
    },
    {
      id: 'tm-11',
      name: 'Neha Kapoor',
      role: 'Student Success Manager',
      department: 'Operations',
      image: '👩‍💼',
      bio: 'Dedicated to ensuring every student succeeds',
      longBio: 'Neha leads the student success team, ensuring that every student receives personalized attention and support throughout their journey. Her empathetic approach has earned her numerous accolades.',
      expertise: ['Student Relations', 'Customer Success', 'Conflict Resolution', 'Training'],
      achievements: [
        'Managed 1,000+ student cases',
        'Maintained 98% satisfaction rate',
        'Developed student support framework',
        'Led team of 15+ support specialists'
      ],
      social: {
        linkedin: '#',
        email: 'neha@educareer.com'
      },
      quote: 'Behind every successful student is a team that believed in them.'
    },
    {
      id: 'tm-12',
      name: 'Rohan Joshi',
      role: 'Partnership Manager',
      department: 'Operations',
      image: '👨‍💼',
      bio: 'Building bridges with universities worldwide',
      longBio: 'Rohan manages relationships with partner universities and organizations. His network spans across continents, opening doors for students to prestigious institutions worldwide.',
      expertise: ['Partnership Development', 'Negotiation', 'Relationship Management', 'International Relations'],
      achievements: [
        'Partnered with 500+ universities globally',
        'Secured exclusive scholarships worth $5M+',
        'Expanded presence to 50+ countries',
        'Negotiated preferential admission terms'
      ],
      social: {
        linkedin: '#',
        email: 'rohan@educareer.com'
      },
      quote: 'Partnerships are about creating value for everyone, especially students.'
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

  filterByDepartment(department: string): void {
    this.selectedDepartment = department;
  }

  getFilteredMembers(): TeamMember[] {
    if (this.selectedDepartment === 'All') {
      return this.teamMembers;
    }
    return this.teamMembers.filter(member => member.department === this.selectedDepartment);
  }

  openMemberDetails(member: TeamMember): void {
    this.selectedMember = member;
  }

  closeMemberDetails(): void {
    this.selectedMember = null;
  }

  getDepartmentColor(department: string): string {
    const dept = this.departments.find(d => d.name === department);
    return dept ? dept.color : '#2c3e50';
  }
}