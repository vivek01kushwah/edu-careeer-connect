import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-computer-science',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './computer-science.html',
  styleUrls: ['./computer-science.css']
})
export class ComputerScienceComponent {
  @Output() close = new EventEmitter<void>();

  csInfo = {
    overview: 'Computer Science Engineering (CSE) is one of the most sought-after engineering disciplines that deals with the theory, design, development, and application of computer systems and software.',
    
    subjects: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Software Engineering',
      'Artificial Intelligence & Machine Learning',
      'Web Development',
      'Cloud Computing',
      'Cybersecurity',
      'Mobile Application Development'
    ],

    careerOptions: [
      {
        title: 'Software Developer',
        description: 'Design, develop, and maintain software applications',
        salary: '₹4-15 LPA'
      },
      {
        title: 'Data Scientist',
        description: 'Analyze complex data to help companies make decisions',
        salary: '₹6-20 LPA'
      },
      {
        title: 'Full Stack Developer',
        description: 'Work on both front-end and back-end development',
        salary: '₹5-18 LPA'
      },
      {
        title: 'DevOps Engineer',
        description: 'Manage infrastructure and deployment pipelines',
        salary: '₹6-20 LPA'
      },
      {
        title: 'Cybersecurity Analyst',
        description: 'Protect systems and networks from security threats',
        salary: '₹5-18 LPA'
      },
      {
        title: 'Cloud Architect',
        description: 'Design and manage cloud infrastructure',
        salary: '₹8-25 LPA'
      }
    ],

    topCompanies: [
      'Google', 'Microsoft', 'Amazon', 'Apple', 'Meta (Facebook)',
      'Netflix', 'Adobe', 'Oracle', 'IBM', 'Intel',
      'Infosys', 'TCS', 'Wipro', 'HCL', 'Tech Mahindra'
    ],

    skills: [
      'Programming Languages (Java, Python, C++, JavaScript)',
      'Problem Solving & Analytical Thinking',
      'Data Structures & Algorithms',
      'System Design',
      'Version Control (Git)',
      'Database Management',
      'API Development',
      'Cloud Platforms (AWS, Azure, GCP)'
    ]
  };

  activeTab: string = 'overview';

  // onClose(): void {
  //   this.close.emit();
  // }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
  constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}