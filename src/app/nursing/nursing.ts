import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-nursing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nursing.html',
  styleUrls: ['./nursing.css']
})
export class NursingComponent {
  @Output() close = new EventEmitter<void>();

  nursingInfo = {
    overview: 'B.Sc Nursing is a 4-year undergraduate degree program that prepares students to provide comprehensive nursing care. It combines theoretical knowledge with practical clinical experience to develop competent nursing professionals who can work in various healthcare settings.',
    
    subjects: [
      'Anatomy & Physiology',
      'Fundamentals of Nursing',
      'Medical-Surgical Nursing',
      'Community Health Nursing',
      'Mental Health Nursing',
      'Pediatric Nursing',
      'Obstetrics & Gynecological Nursing',
      'Nursing Research & Statistics',
      'Pharmacology',
      'Microbiology',
      'Nutrition & Dietetics',
      'Nursing Administration'
    ],

    careerOptions: [
      {
        title: 'Staff Nurse',
        description: 'Provide direct patient care in hospitals and clinics',
        salary: '₹3-7 LPA'
      },
      {
        title: 'ICU Nurse',
        description: 'Specialize in critical care and intensive care units',
        salary: '₹4-10 LPA'
      },
      {
        title: 'Nurse Educator',
        description: 'Teach and train nursing students in academic institutions',
        salary: '₹4-9 LPA'
      },
      {
        title: 'Clinical Nurse Specialist',
        description: 'Advanced practice nurse in specialized areas',
        salary: '₹5-12 LPA'
      },
      {
        title: 'Nursing Administrator',
        description: 'Manage nursing departments and healthcare facilities',
        salary: '₹6-15 LPA'
      },
      {
        title: 'Public Health Nurse',
        description: 'Work in community health and preventive care',
        salary: '₹3-8 LPA'
      }
    ],

    topColleges: [
      'AIIMS Delhi - College of Nursing',
      'CMC Vellore - College of Nursing',
      'PGIMER Chandigarh - National Institute of Nursing Education',
      'JIPMER Puducherry - College of Nursing',
      'Kasturba Medical College, Manipal',
      'Armed Forces Medical College, Pune',
      'Banaras Hindu University, Varanasi',
      'Jamia Hamdard University, Delhi',
      'Symbiosis College of Nursing, Pune',
      'Rajkumari Amrit Kaur College of Nursing, Delhi'
    ],

    skills: [
      'Patient Care & Compassion',
      'Clinical Skills & Procedures',
      'Communication Skills',
      'Critical Thinking & Decision Making',
      'Attention to Detail',
      'Emotional Stability',
      'Time Management',
      'Teamwork & Collaboration'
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