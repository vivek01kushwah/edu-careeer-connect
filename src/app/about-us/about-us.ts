import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { Router } from '@angular/router';
// import { RouterLink } from "@angular/router";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

interface Statistic {
  icon: string;
  value: string;
  label: string;
  color: string;
}

interface Achievement {
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface Value {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about-us.html',
  styleUrls: ['./about-us.css']
})
export class AboutUsComponent implements OnInit {
    @Output() close = new EventEmitter<void>();  // ⬅️ ADD THIS
  statistics: Statistic[] = [
    { icon: '🎓', value: '10,000+', label: 'Students Helped', color: '#3498db' },
    { icon: '🏛️', value: '500+', label: 'Partner Colleges', color: '#e74c3c' },
    { icon: '🌍', value: '50+', label: 'Countries Covered', color: '#16a085' },
    { icon: '⭐', value: '4.8/5', label: 'Average Rating', color: '#f39c12' }
  ];

  values: Value[] = [
    {
      icon: '🎯',
      title: 'Student-Centric Approach',
      description: 'Every decision we make puts students first, ensuring their success and growth'
    },
    {
      icon: '🔍',
      title: 'Transparency',
      description: 'Honest, unbiased information and guidance for informed educational decisions'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Leveraging technology to make education accessible and efficient'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'Building trust through ethical practices and genuine care for students'
    },
    {
      icon: '🌟',
      title: 'Excellence',
      description: 'Committed to delivering the highest quality of service and support'
    },
    {
      icon: '🌈',
      title: 'Diversity',
      description: 'Celebrating diverse backgrounds and creating inclusive opportunities'
    }
  ];

  achievements: Achievement[] = [
    {
      year: '2020',
      title: 'Founded EduCareer',
      description: 'Started with a vision to democratize education access',
      icon: '🚀'
    },
    {
      year: '2021',
      title: 'Reached 1000+ Students',
      description: 'Helped our first thousand students find their dream colleges',
      icon: '🎉'
    },
    {
      year: '2022',
      title: 'International Expansion',
      description: 'Expanded services to study abroad counseling',
      icon: '🌍'
    },
    {
      year: '2023',
      title: 'AI-Powered Platform',
      description: 'Launched intelligent college predictor and career guidance',
      icon: '🤖'
    },
    {
      year: '2024',
      title: 'Award Recognition',
      description: 'Recognized as Best EdTech Platform by Education Leaders',
      icon: '🏆'
    },
    {
      year: '2025',
      title: 'Future Goals',
      description: 'Aiming to help 100,000+ students achieve their dreams',
      icon: '🎯'
    }
  ];

  teamMembers: TeamMember[] = [
    {
      name: 'Neeraj Kumar',
      role: 'Founder & CEO',
      image: '👨‍💼',
      bio: 'Former education consultant with 15+ years of experience in career counseling',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'niraj@educareer.com'
      }
    },
    {
      name: 'Sandeep Kumar',
      role: 'Founder & CEO',
      image: '👨‍💼',
      bio: 'Expert counselor specializing in MBA and engineering admissions',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sandeep@educareer.com'
      }
    },
    {
      name: 'Abhishek Gupta',
      role: 'Technology Lead',
      image: '👨‍💻',
      bio: 'Building innovative solutions to simplify the college admission process',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'abhishek@educareer.com'
      }
    },
    {
      name: 'Vivek Kushwah',
      role: 'Technology lead',
      image: '👨‍💻',
      bio: 'Connecting students with global opportunities for 10+ years',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'vivek@educareer.com'
      }
    }
  ];

  ngOnInit(): void {
    this.animateCounters();
  }

  animateCounters(): void {
    // Animation logic can be implemented here
    console.log('Counters animated');
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}