import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pharmacy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pharmacy.html',
  styleUrls: ['./pharmacy.css']
})
export class PharmacyComponent {
  @Output() close = new EventEmitter<void>();

  pharmacyInfo = {
    overview: 'B.Pharm (Bachelor of Pharmacy) is a 4-year undergraduate degree program that focuses on the study of pharmaceutical sciences, drug formulation, and healthcare. It prepares students for careers in the pharmaceutical industry, hospitals, and drug regulatory agencies.',

    subjects: [
      'Pharmaceutical Chemistry',
      'Pharmacology',
      'Pharmaceutics',
      'Pharmacognosy',
      'Pharmaceutical Analysis',
      'Clinical Pharmacy',
      'Drug Regulatory Affairs',
      'Hospital Pharmacy',
      'Pharmaceutical Biotechnology',
      'Pharmaceutical Engineering',
      'Medicinal Chemistry',
      'Quality Assurance'
    ],

    careerOptions: [
      {
        title: 'Community Pharmacist',
        description: 'Dispense medications and provide healthcare advice',
        salary: '₹3-8 LPA'
      },
      {
        title: 'Hospital Pharmacist',
        description: 'Manage hospital pharmacy and patient care',
        salary: '₹4-10 LPA'
      },
      {
        title: 'Research Scientist',
        description: 'Conduct pharmaceutical research and drug development',
        salary: '₹5-15 LPA'
      },
      {
        title: 'Quality Control Manager',
        description: 'Ensure drug quality and regulatory compliance',
        salary: '₹4-12 LPA'
      },
      {
        title: 'Drug Regulatory Affairs',
        description: 'Handle drug approval and regulatory processes',
        salary: '₹5-14 LPA'
      },
      {
        title: 'Medical Representative',
        description: 'Promote pharmaceutical products to healthcare professionals',
        salary: '₹3-10 LPA'
      }
    ],

    topColleges: [
      'Jamia Hamdard University, Delhi',
      'ICT Mumbai (UDCT)',
      'NIPER Mohali',
      'JSS College of Pharmacy, Ooty',
      'Manipal College of Pharmaceutical Sciences',
      'Birla Institute of Technology, Ranchi',
      'Poona College of Pharmacy, Pune',
      'Delhi Pharmaceutical Sciences, Delhi',
      'Bombay College of Pharmacy, Mumbai',
      'Amrita School of Pharmacy, Kochi'
    ],

    skills: [
      'Knowledge of Pharmaceutical Sciences',
      'Attention to Detail',
      'Analytical Skills',
      'Communication Skills',
      'Patient Care & Counseling',
      'Understanding of Drug Regulations',
      'Laboratory Skills',
      'Problem-Solving Abilities'
    ]
  };

  activeTab: string = 'overview';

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
}