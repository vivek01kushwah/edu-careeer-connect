import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ExamDetails {
  id: string;
  name: string;
  fullName: string;
  logo: string;
  examType: 'Online Exam' | 'Offline Exam';
  examDate: string;
  applicationForm: string;
  resultAnnounce: string;
  category: string;
}

interface ExamCategory {
  id: string;
  name: string;
  icon?: string;
}

@Component({
  selector: 'app-entrance-exams',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './entrance-exams.html',
  styleUrls: ['./entrance-exams.css']
})
export class EntranceExamsComponent {
  searchQuery: string = '';
  selectedCategory: string = '';
  filteredExams: ExamDetails[] = [];
  isSearchActive: boolean = false;

  categories: ExamCategory[] = [
    { id: 'engineering', name: 'Engineering', icon: '⚙️' },
    { id: 'medical', name: 'Medical', icon: '🏥' },
    { id: 'management', name: 'Management', icon: '💼' },
    { id: 'science', name: 'Science', icon: '🔬' },
    { id: 'pharmacy', name: 'Pharmacy', icon: '💊' },
    { id: 'law', name: 'Law', icon: '⚖️' },
    { id: 'computer', name: 'Computer Applications', icon: '💻' },
    { id: 'arts', name: 'Arts', icon: '🎨' },
    { id: 'education', name: 'Education', icon: '📚' },
    { id: 'design', name: 'Design', icon: '🎨' },
    { id: 'architecture', name: 'Architecture', icon: '🏛️' },
    { id: 'commerce', name: 'Commerce', icon: '💰' },
    { id: 'paramedical', name: 'Paramedical', icon: '🩺' },
    { id: 'dental', name: 'Dental', icon: '🦷' },
    { id: 'class12', name: 'Class 12 Exams', icon: '📖' },
    { id: 'agriculture', name: 'Agriculture', icon: '🌾' },
    { id: 'class10', name: 'Class 10 Exams', icon: '📝' },
    { id: 'hotel', name: 'Hotel Management', icon: '🏨' },
    { id: 'veterinary', name: 'Veterinary Sciences', icon: '🐾' },
    { id: 'vocational', name: 'Vocational Courses', icon: '🔧' },
    { id: 'study-abroad', name: 'Study Abroad Exams', icon: '✈️' },
    { id: 'mass-comm', name: 'Mass Communications', icon: '📺' },
    { id: 'aviation', name: 'Aviation', icon: '✈️' },
    { id: 'animation', name: 'Animation', icon: '🎬' }
  ];

  topExams: string[] = [
    'JEE MAIN', 'NEET', 'CAT', 'GATE', 'CLAT', 
    'JEE ADVANCED', 'COMEDK UGET', 'AP EAPCET', 'WBJEE', 'KCET'
  ];

  allExams: ExamDetails[] = [
    // Engineering Exams
    {
      id: 'cuet-2025',
      name: 'CUET 2025',
      fullName: 'Common Universities Entrance Test',
      logo: '🎓',
      examType: 'Offline Exam',
      examDate: '13 May 25 - 03 Jun 25',
      applicationForm: '01 Mar 25 - 24 Mar 25',
      resultAnnounce: '04 Jul 25',
      category: 'engineering'
    },
    {
      id: 'jee-main-2026',
      name: 'JEE Main 2026',
      fullName: 'Joint Entrance Exam Main',
      logo: '⚙️',
      examType: 'Online Exam',
      examDate: '22 Jan 26 - 30 Jan 26',
      applicationForm: '15 Oct 25 - 25 Nov 25',
      resultAnnounce: '19 Feb 26',
      category: 'engineering'
    },
    {
      id: 'jee-advanced-2025',
      name: 'JEE Advanced 2025',
      fullName: 'Joint Entrance Examination Advanced',
      logo: '⚙️',
      examType: 'Online Exam',
      examDate: '18 May 25',
      applicationForm: '23 Apr 25 - 02 May 25',
      resultAnnounce: '02 Jun 25',
      category: 'engineering'
    },
    {
      id: 'gate-2026',
      name: 'GATE 2026',
      fullName: 'Graduate Aptitude Test in Engineering',
      logo: '🎓',
      examType: 'Online Exam',
      examDate: '07 Feb 26',
      applicationForm: '28 Aug 25 - 13 Oct 25',
      resultAnnounce: '19 Mar 26',
      category: 'engineering'
    },
    {
      id: 'bitsat-2025',
      name: 'BITSAT 2025',
      fullName: 'Birla Institute of Technology and Science Admission Test',
      logo: '⚙️',
      examType: 'Online Exam',
      examDate: '26 May 25 - 30 May 25',
      applicationForm: '26 May 25 - 10 Jun 25',
      resultAnnounce: '16 Jun 25',
      category: 'engineering'
    },
    {
      id: 'wbjee-2025',
      name: 'WBJEE 2025',
      fullName: 'West Bengal Joint Entrance Examination',
      logo: '⚙️',
      examType: 'Offline Exam',
      examDate: '27 Apr 25',
      applicationForm: '09 Jan 25 - 05 Feb 25',
      resultAnnounce: '22 Aug 25',
      category: 'engineering'
    },
    {
      id: 'ts-eamcet-2025',
      name: 'TS EAMCET 2025',
      fullName: 'Telangana State Engineering Agricultural Medical Common Entrance Test',
      logo: '⚙️',
      examType: 'Online Exam',
      examDate: '29 Apr 25 - 05 May 25',
      applicationForm: '01 Mar 25 - 04 Apr 25',
      resultAnnounce: '11 May 25',
      category: 'engineering'
    },
    {
      id: 'keam-2026',
      name: 'KEAM 2026',
      fullName: 'Kerala Engineering Agricultural Medical Entrance Exam',
      logo: '⚙️',
      examType: 'Online Exam',
      examDate: '23 Apr 25 - 29 Apr 25',
      applicationForm: '20 Feb 25 - 12 Mar 25',
      resultAnnounce: '01 Jul 25',
      category: 'engineering'
    },

    // Medical Exams
    {
      id: 'neet-2025',
      name: 'NEET 2025',
      fullName: 'National Eligibility cum Entrance Test',
      logo: '🏥',
      examType: 'Offline Exam',
      examDate: '04 May 25',
      applicationForm: '15 Jan 25 - 15 Feb 25',
      resultAnnounce: '05 Jun 25',
      category: 'medical'
    },
    {
      id: 'aiims-2025',
      name: 'AIIMS 2025',
      fullName: 'All India Institute of Medical Sciences',
      logo: '🏥',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '01 Mar 25 - 31 Mar 25',
      resultAnnounce: '15 Jun 25',
      category: 'medical'
    },
    {
      id: 'jipmer-2025',
      name: 'JIPMER 2025',
      fullName: 'Jawaharlal Institute of Postgraduate Medical Education and Research',
      logo: '🏥',
      examType: 'Online Exam',
      examDate: '08 Jun 25',
      applicationForm: '15 Mar 25 - 20 Apr 25',
      resultAnnounce: '25 Jun 25',
      category: 'medical'
    },
    {
      id: 'afmc-2025',
      name: 'AFMC 2025',
      fullName: 'Armed Forces Medical College Entrance Exam',
      logo: '🏥',
      examType: 'Online Exam',
      examDate: '12 Jun 25',
      applicationForm: '01 Apr 25 - 30 Apr 25',
      resultAnnounce: '30 Jun 25',
      category: 'medical'
    },

    // Management Exams
    {
      id: 'cat-2025',
      name: 'CAT 2025',
      fullName: 'Common Admission Test',
      logo: '💼',
      examType: 'Online Exam',
      examDate: '24 Nov 25',
      applicationForm: '01 Aug 25 - 20 Sep 25',
      resultAnnounce: '02 Jan 26',
      category: 'management'
    },
    {
      id: 'xat-2026',
      name: 'XAT 2026',
      fullName: 'Xavier Aptitude Test',
      logo: '💼',
      examType: 'Online Exam',
      examDate: '05 Jan 26',
      applicationForm: '10 Aug 25 - 30 Nov 25',
      resultAnnounce: '31 Jan 26',
      category: 'management'
    },
    {
      id: 'snap-2025',
      name: 'SNAP 2025',
      fullName: 'Symbiosis National Aptitude Test',
      logo: '💼',
      examType: 'Online Exam',
      examDate: '15 Dec 25',
      applicationForm: '01 Sep 25 - 25 Nov 25',
      resultAnnounce: '10 Jan 26',
      category: 'management'
    },
    {
      id: 'mat-2025',
      name: 'MAT 2025',
      fullName: 'Management Aptitude Test',
      logo: '💼',
      examType: 'Online Exam',
      examDate: '10 Dec 25',
      applicationForm: '01 Oct 25 - 30 Nov 25',
      resultAnnounce: '20 Dec 25',
      category: 'management'
    },

    // Law Exams
    {
      id: 'clat-2025',
      name: 'CLAT 2025',
      fullName: 'Common Law Admission Test',
      logo: '⚖️',
      examType: 'Online Exam',
      examDate: '07 Dec 25',
      applicationForm: '15 Jul 25 - 15 Oct 25',
      resultAnnounce: '20 Dec 25',
      category: 'law'
    },
    {
      id: 'ailet-2025',
      name: 'AILET 2025',
      fullName: 'All India Law Entrance Test',
      logo: '⚖️',
      examType: 'Online Exam',
      examDate: '14 Dec 25',
      applicationForm: '01 Aug 25 - 30 Oct 25',
      resultAnnounce: '31 Dec 25',
      category: 'law'
    },
    {
      id: 'lsat-2025',
      name: 'LSAT India 2025',
      fullName: 'Law School Admission Test',
      logo: '⚖️',
      examType: 'Online Exam',
      examDate: '20 Dec 25',
      applicationForm: '15 Aug 25 - 10 Nov 25',
      resultAnnounce: '05 Jan 26',
      category: 'law'
    },
    {
      id: 'slat-2025',
      name: 'SLAT 2025',
      fullName: 'Symbiosis Law Admission Test',
      logo: '⚖️',
      examType: 'Online Exam',
      examDate: '18 Dec 25',
      applicationForm: '20 Aug 25 - 15 Nov 25',
      resultAnnounce: '31 Dec 25',
      category: 'law'
    },

    // Science Exams
    {
      id: 'kvpy-2025',
      name: 'KVPY 2025',
      fullName: 'Kishore Vaigyanik Protsahan Yojana',
      logo: '🔬',
      examType: 'Online Exam',
      examDate: '15 Nov 25',
      applicationForm: '01 Aug 25 - 30 Sep 25',
      resultAnnounce: '15 Dec 25',
      category: 'science'
    },
    {
      id: 'nest-2025',
      name: 'NEST 2025',
      fullName: 'National Entrance Screening Test',
      logo: '🔬',
      examType: 'Online Exam',
      examDate: '22 Jun 25',
      applicationForm: '15 Feb 25 - 31 Mar 25',
      resultAnnounce: '10 Jul 25',
      category: 'science'
    },
    {
      id: 'iiser-2025',
      name: 'IISER 2025',
      fullName: 'Indian Institute of Science Education and Research',
      logo: '🔬',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '01 Mar 25 - 15 Apr 25',
      resultAnnounce: '15 Jun 25',
      category: 'science'
    },
    {
      id: 'jnu-ceeb-2025',
      name: 'JNU CEEB 2025',
      fullName: 'Jawaharlal Nehru University Combined Entrance Examination for Biotechnology',
      logo: '🔬',
      examType: 'Online Exam',
      examDate: '10 Jun 25',
      applicationForm: '15 Mar 25 - 30 Apr 25',
      resultAnnounce: '25 Jun 25',
      category: 'science'
    },

    // Pharmacy Exams
    {
      id: 'gpat-2025',
      name: 'GPAT 2025',
      fullName: 'Graduate Pharmacy Aptitude Test',
      logo: '💊',
      examType: 'Online Exam',
      examDate: '08 Feb 26',
      applicationForm: '01 Nov 25 - 15 Dec 25',
      resultAnnounce: '28 Feb 26',
      category: 'pharmacy'
    },
    {
      id: 'mh-cet-pharmacy-2025',
      name: 'MH CET Pharmacy 2025',
      fullName: 'Maharashtra Common Entrance Test for Pharmacy',
      logo: '💊',
      examType: 'Online Exam',
      examDate: '15 May 25',
      applicationForm: '01 Mar 25 - 30 Apr 25',
      resultAnnounce: '31 May 25',
      category: 'pharmacy'
    },
    {
      id: 'au-aimee-2025',
      name: 'AU AIMEE 2025',
      fullName: 'Apeejay University All India MPharm Entrance Exam',
      logo: '💊',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '10 Mar 25 - 05 May 25',
      resultAnnounce: '05 Jun 25',
      category: 'pharmacy'
    },
    {
      id: 'manipal-mhpe-2025',
      name: 'Manipal MHPE 2025',
      fullName: 'Manipal Master of Hospital Pharmacy Entrance',
      logo: '💊',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '15 Mar 25 - 10 May 25',
      resultAnnounce: '10 Jun 25',
      category: 'pharmacy'
    },

    // Computer Applications
    {
      id: 'nimcet-2025',
      name: 'NIMCET 2025',
      fullName: 'NIT MCA Common Entrance Test',
      logo: '💻',
      examType: 'Online Exam',
      examDate: '15 Jun 25',
      applicationForm: '01 Mar 25 - 30 Apr 25',
      resultAnnounce: '30 Jun 25',
      category: 'computer'
    },
    {
      id: 'jnu-mca-2025',
      name: 'JNU MCA 2025',
      fullName: 'Jawaharlal Nehru University MCA Entrance',
      logo: '💻',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '15 Feb 25 - 15 Apr 25',
      resultAnnounce: '10 Jun 25',
      category: 'computer'
    },
    {
      id: 'bhu-mca-2025',
      name: 'BHU MCA 2025',
      fullName: 'Banaras Hindu University MCA Entrance',
      logo: '💻',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '01 Mar 25 - 20 Apr 25',
      resultAnnounce: '15 Jun 25',
      category: 'computer'
    },
    {
      id: 'ipu-cet-2025',
      name: 'IPU CET 2025',
      fullName: 'Indraprastha University Common Entrance Test',
      logo: '💻',
      examType: 'Online Exam',
      examDate: '30 May 25',
      applicationForm: '10 Mar 25 - 25 Apr 25',
      resultAnnounce: '20 Jun 25',
      category: 'computer'
    },

    // Design Exams
    {
      id: 'nid-2025',
      name: 'NID 2025',
      fullName: 'National Institute of Design Entrance Exam',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '12 Jan 26',
      applicationForm: '01 Sep 25 - 31 Oct 25',
      resultAnnounce: '15 Feb 26',
      category: 'design'
    },
    {
      id: 'uceed-2026',
      name: 'UCEED 2026',
      fullName: 'Undergraduate Common Entrance Exam for Design',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '18 Jan 26',
      applicationForm: '05 Sep 25 - 05 Nov 25',
      resultAnnounce: '15 Mar 26',
      category: 'design'
    },
    {
      id: 'ceed-2026',
      name: 'CEED 2026',
      fullName: 'Common Entrance Examination for Design',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '19 Jan 26',
      applicationForm: '10 Sep 25 - 10 Nov 25',
      resultAnnounce: '20 Mar 26',
      category: 'design'
    },
    {
      id: 'nift-2025',
      name: 'NIFT 2025',
      fullName: 'National Institute of Fashion Technology',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '16 Feb 25',
      applicationForm: '01 Oct 24 - 31 Dec 24',
      resultAnnounce: '31 Mar 25',
      category: 'design'
    },

    // Architecture Exams
    {
      id: 'nata-2025',
      name: 'NATA 2025',
      fullName: 'National Aptitude Test in Architecture',
      logo: '🏛️',
      examType: 'Online Exam',
      examDate: '15 Apr 25',
      applicationForm: '01 Feb 25 - 31 Mar 25',
      resultAnnounce: '30 Apr 25',
      category: 'architecture'
    },
    {
      id: 'jee-main-paper2-2025',
      name: 'JEE Main Paper 2 2025',
      fullName: 'Joint Entrance Exam Main (B.Arch)',
      logo: '🏛️',
      examType: 'Online Exam',
      examDate: '22 Jan 26',
      applicationForm: '15 Oct 25 - 25 Nov 25',
      resultAnnounce: '19 Feb 26',
      category: 'architecture'
    },
    {
      id: 'aaa-2025',
      name: 'AAA 2025',
      fullName: 'Aligarh Muslim University Architecture Aptitude',
      logo: '🏛️',
      examType: 'Offline Exam',
      examDate: '05 May 25',
      applicationForm: '01 Feb 25 - 31 Mar 25',
      resultAnnounce: '25 May 25',
      category: 'architecture'
    },
    {
      id: 'spa-2025',
      name: 'SPA 2025',
      fullName: 'School of Planning and Architecture',
      logo: '🏛️',
      examType: 'Online Exam',
      examDate: '20 Apr 25',
      applicationForm: '15 Jan 25 - 15 Mar 25',
      resultAnnounce: '10 May 25',
      category: 'architecture'
    },

    // Commerce Exams
    {
      id: 'duet-2025',
      name: 'DUET 2025',
      fullName: 'Delhi University Entrance Test',
      logo: '💰',
      examType: 'Online Exam',
      examDate: '25 Jun 25',
      applicationForm: '01 Apr 25 - 31 May 25',
      resultAnnounce: '15 Jul 25',
      category: 'commerce'
    },
    {
      id: 'npat-2025',
      name: 'NPAT 2025',
      fullName: 'NMIMS Programs After Twelfth',
      logo: '💰',
      examType: 'Online Exam',
      examDate: '10 Apr 25',
      applicationForm: '01 Jan 25 - 31 Mar 25',
      resultAnnounce: '30 Apr 25',
      category: 'commerce'
    },
    {
      id: 'christ-2025',
      name: 'CHRIST 2025',
      fullName: 'Christ University Entrance Test',
      logo: '💰',
      examType: 'Online Exam',
      examDate: '15 May 25',
      applicationForm: '01 Feb 25 - 30 Apr 25',
      resultAnnounce: '05 Jun 25',
      category: 'commerce'
    },
    {
      id: 'ipmat-2025',
      name: 'IPMAT 2025',
      fullName: 'Integrated Programme in Management Aptitude Test',
      logo: '💰',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '15 Jan 25 - 15 Apr 25',
      resultAnnounce: '10 Jun 25',
      category: 'commerce'
    },

    // Paramedical Exams
    {
      id: 'aiims-bsc-nursing-2025',
      name: 'AIIMS BSc Nursing 2025',
      fullName: 'All India Institute of Medical Sciences BSc Nursing',
      logo: '🩺',
      examType: 'Online Exam',
      examDate: '18 Jun 25',
      applicationForm: '01 Apr 25 - 31 May 25',
      resultAnnounce: '10 Jul 25',
      category: 'paramedical'
    },
    {
      id: 'jipmer-bsc-nursing-2025',
      name: 'JIPMER BSc Nursing 2025',
      fullName: 'JIPMER Bachelor of Science in Nursing',
      logo: '🩺',
      examType: 'Online Exam',
      examDate: '22 Jun 25',
      applicationForm: '15 Apr 25 - 05 Jun 25',
      resultAnnounce: '15 Jul 25',
      category: 'paramedical'
    },
    {
      id: 'bhu-paramedical-2025',
      name: 'BHU Paramedical 2025',
      fullName: 'Banaras Hindu University Paramedical Entrance',
      logo: '🩺',
      examType: 'Online Exam',
      examDate: '28 May 25',
      applicationForm: '01 Mar 25 - 20 Apr 25',
      resultAnnounce: '20 Jun 25',
      category: 'paramedical'
    },
    {
      id: 'nims-2025',
      name: 'NIMS 2025',
      fullName: 'National Institute of Medical Sciences Paramedical',
      logo: '🩺',
      examType: 'Online Exam',
      examDate: '05 Jun 25',
      applicationForm: '15 Mar 25 - 25 May 25',
      resultAnnounce: '25 Jun 25',
      category: 'paramedical'
    },

    // Dental Exams
    {
      id: 'neet-mds-2025',
      name: 'NEET MDS 2025',
      fullName: 'National Eligibility cum Entrance Test Master of Dental Surgery',
      logo: '🦷',
      examType: 'Online Exam',
      examDate: '18 Mar 25',
      applicationForm: '15 Jan 25 - 15 Feb 25',
      resultAnnounce: '10 Apr 25',
      category: 'dental'
    },
    {
      id: 'aiims-mds-2025',
      name: 'AIIMS MDS 2025',
      fullName: 'All India Institute of Medical Sciences MDS',
      logo: '🦷',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '01 Mar 25 - 30 Apr 25',
      resultAnnounce: '20 Jun 25',
      category: 'dental'
    },
    {
      id: 'manipal-bds-2025',
      name: 'Manipal BDS 2025',
      fullName: 'Manipal Bachelor of Dental Surgery',
      logo: '🦷',
      examType: 'Online Exam',
      examDate: '15 May 25',
      applicationForm: '01 Feb 25 - 30 Apr 25',
      resultAnnounce: '05 Jun 25',
      category: 'dental'
    },
    {
      id: 'kiit-bds-2025',
      name: 'KIIT BDS 2025',
      fullName: 'Kalinga Institute of Industrial Technology BDS',
      logo: '🦷',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '10 Feb 25 - 05 May 25',
      resultAnnounce: '10 Jun 25',
      category: 'dental'
    },

    // Agriculture Exams
    {
      id: 'icar-aieea-2025',
      name: 'ICAR AIEEA 2025',
      fullName: 'Indian Council of Agricultural Research All India Entrance Examination',
      logo: '🌾',
      examType: 'Online Exam',
      examDate: '28 Apr 25',
      applicationForm: '15 Feb 25 - 15 Apr 25',
      resultAnnounce: '20 May 25',
      category: 'agriculture'
    },

    // Arts Exams
    {
      id: 'jnu-arts-2025',
      name: 'JNU Arts 2025',
      fullName: 'Jawaharlal Nehru University Arts Entrance',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '15 May 25',
      applicationForm: '01 Mar 25 - 30 Apr 25',
      resultAnnounce: '10 Jun 25',
      category: 'arts'
    },
    {
      id: 'bhu-arts-2025',
      name: 'BHU Arts 2025',
      fullName: 'Banaras Hindu University Arts Entrance',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '01 Feb 25 - 15 Apr 25',
      resultAnnounce: '15 Jun 25',
      category: 'arts'
    },
    {
      id: 'du-arts-2025',
      name: 'DU Arts 2025',
      fullName: 'Delhi University Arts Entrance Test',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '25 Jun 25',
      applicationForm: '01 Apr 25 - 31 May 25',
      resultAnnounce: '15 Jul 25',
      category: 'arts'
    },
    {
      id: 'jamia-arts-2025',
      name: 'Jamia Arts 2025',
      fullName: 'Jamia Millia Islamia Arts Entrance',
      logo: '🎨',
      examType: 'Online Exam',
      examDate: '30 May 25',
      applicationForm: '15 Mar 25 - 15 May 25',
      resultAnnounce: '20 Jun 25',
      category: 'arts'
    },

    // Education Exams
    {
      id: 'du-bed-2025',
      name: 'DU B.Ed 2025',
      fullName: 'Delhi University Bachelor of Education',
      logo: '📚',
      examType: 'Online Exam',
      examDate: '15 Jun 25',
      applicationForm: '01 Apr 25 - 31 May 25',
      resultAnnounce: '05 Jul 25',
      category: 'education'
    },
    {
      id: 'ip-bed-2025',
      name: 'IP B.Ed 2025',
      fullName: 'Indraprastha University B.Ed Entrance',
      logo: '📚',
      examType: 'Online Exam',
      examDate: '20 Jun 25',
      applicationForm: '10 Apr 25 - 05 Jun 25',
      resultAnnounce: '10 Jul 25',
      category: 'education'
    },
    {
      id: 'ignou-bed-2025',
      name: 'IGNOU B.Ed 2025',
      fullName: 'Indira Gandhi National Open University B.Ed',
      logo: '📚',
      examType: 'Online Exam',
      examDate: '25 Jun 25',
      applicationForm: '15 Apr 25 - 10 Jun 25',
      resultAnnounce: '15 Jul 25',
      category: 'education'
    },
    {
      id: 'ncert-bed-2025',
      name: 'NCERT B.Ed 2025',
      fullName: 'National Council of Educational Research and Training B.Ed',
      logo: '📚',
      examType: 'Online Exam',
      examDate: '30 Jun 25',
      applicationForm: '20 Apr 25 - 15 Jun 25',
      resultAnnounce: '20 Jul 25',
      category: 'education'
    },

    // Hotel Management Exams
    {
      id: 'nchmct-2025',
      name: 'NCHMCT 2025',
      fullName: 'National Council for Hotel Management Joint Entrance Exam',
      logo: '🏨',
      examType: 'Online Exam',
      examDate: '15 May 25',
      applicationForm: '15 Feb 25 - 15 Apr 25',
      resultAnnounce: '05 Jun 25',
      category: 'hotel'
    },
    {
      id: 'iihm-ecat-2025',
      name: 'IIHM eCat 2025',
      fullName: 'International Institute of Hotel Management Entrance',
      logo: '🏨',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '01 Mar 25 - 10 May 25',
      resultAnnounce: '10 Jun 25',
      category: 'hotel'
    },
    {
      id: 'aima-ugat-2025',
      name: 'AIMA UGAT 2025',
      fullName: 'All India Management Association Under Graduate Aptitude Test',
      logo: '🏨',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '10 Mar 25 - 15 May 25',
      resultAnnounce: '15 Jun 25',
      category: 'hotel'
    },
    {
      id: 'wihm-2025',
      name: 'WIHM 2025',
      fullName: 'Welcomgroup Institute of Hotel Management',
      logo: '🏨',
      examType: 'Online Exam',
      examDate: '30 May 25',
      applicationForm: '15 Mar 25 - 20 May 25',
      resultAnnounce: '20 Jun 25',
      category: 'hotel'
    },

    // Veterinary Sciences
    {
      id: 'aipvt-2025',
      name: 'AIPVT 2025',
      fullName: 'All India Pre-Veterinary Test',
      logo: '🐾',
      examType: 'Online Exam',
      examDate: '12 May 25',
      applicationForm: '01 Mar 25 - 30 Apr 25',
      resultAnnounce: '05 Jun 25',
      category: 'veterinary'
    },
    {
      id: 'bhu-veterinary-2025',
      name: 'BHU Veterinary 2025',
      fullName: 'Banaras Hindu University Veterinary Entrance',
      logo: '🐾',
      examType: 'Online Exam',
      examDate: '18 May 25',
      applicationForm: '01 Feb 25 - 10 Apr 25',
      resultAnnounce: '10 Jun 25',
      category: 'veterinary'
    },
    {
      id: 'rajuvas-2025',
      name: 'RAJUVAS 2025',
      fullName: 'Rajasthan University of Veterinary and Animal Sciences',
      logo: '🐾',
      examType: 'Online Exam',
      examDate: '22 May 25',
      applicationForm: '15 Feb 25 - 15 Apr 25',
      resultAnnounce: '15 Jun 25',
      category: 'veterinary'
    },
    {
      id: 'ouat-veterinary-2025',
      name: 'OUAT Veterinary 2025',
      fullName: 'Odisha University of Agriculture and Technology Veterinary',
      logo: '🐾',
      examType: 'Online Exam',
      examDate: '28 May 25',
      applicationForm: '20 Feb 25 - 20 Apr 25',
      resultAnnounce: '20 Jun 25',
      category: 'veterinary'
    },

    // Vocational Courses
    {
      id: 'iti-2025',
      name: 'ITI 2025',
      fullName: 'Industrial Training Institute Entrance',
      logo: '🔧',
      examType: 'Offline Exam',
      examDate: '15 Jun 25',
      applicationForm: '01 Apr 25 - 31 May 25',
      resultAnnounce: '30 Jun 25',
      category: 'vocational'
    },
    {
      id: 'polytechnic-2025',
      name: 'Polytechnic 2025',
      fullName: 'Diploma in Engineering Entrance',
      logo: '🔧',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '15 Mar 25 - 10 May 25',
      resultAnnounce: '10 Jun 25',
      category: 'vocational'
    },
    {
      id: 'ncvt-2025',
      name: 'NCVT 2025',
      fullName: 'National Council for Vocational Training',
      logo: '🔧',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '20 Mar 25 - 15 May 25',
      resultAnnounce: '15 Jun 25',
      category: 'vocational'
    },
    {
      id: 'dgt-2025',
      name: 'DGT 2025',
      fullName: 'Directorate General of Training',
      logo: '🔧',
      examType: 'Online Exam',
      examDate: '30 May 25',
      applicationForm: '25 Mar 25 - 20 May 25',
      resultAnnounce: '20 Jun 25',
      category: 'vocational'
    },

    // Study Abroad Exams
    {
      id: 'sat-2025',
      name: 'SAT 2025',
      fullName: 'Scholastic Assessment Test',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: 'Multiple Dates',
      applicationForm: 'Ongoing',
      resultAnnounce: '15 Days after exam',
      category: 'study-abroad'
    },
    {
      id: 'act-2025',
      name: 'ACT 2025',
      fullName: 'American College Testing',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: 'Multiple Dates',
      applicationForm: 'Ongoing',
      resultAnnounce: '2-8 Weeks after exam',
      category: 'study-abroad'
    },
    {
      id: 'gre-2025',
      name: 'GRE 2025',
      fullName: 'Graduate Record Examinations',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: 'Multiple Dates',
      applicationForm: 'Ongoing',
      resultAnnounce: '10-15 Days after exam',
      category: 'study-abroad'
    },
    {
      id: 'gmat-2025',
      name: 'GMAT 2025',
      fullName: 'Graduate Management Admission Test',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: 'Multiple Dates',
      applicationForm: 'Ongoing',
      resultAnnounce: 'Immediately after exam',
      category: 'study-abroad'
    },

    // Mass Communications
    {
      id: 'iimc-2025',
      name: 'IIMC 2025',
      fullName: 'Indian Institute of Mass Communication Entrance',
      logo: '📺',
      examType: 'Online Exam',
      examDate: '15 May 25',
      applicationForm: '01 Mar 25 - 30 Apr 25',
      resultAnnounce: '10 Jun 25',
      category: 'mass-comm'
    },
    {
      id: 'jmi-mass-comm-2025',
      name: 'JMI Mass Comm 2025',
      fullName: 'Jamia Millia Islamia Mass Communication',
      logo: '📺',
      examType: 'Online Exam',
      examDate: '20 May 25',
      applicationForm: '10 Mar 25 - 05 May 25',
      resultAnnounce: '15 Jun 25',
      category: 'mass-comm'
    },
    {
      id: 'symbiosis-sjmc-2025',
      name: 'Symbiosis SJMC 2025',
      fullName: 'Symbiosis Institute of Journalism and Mass Communication',
      logo: '📺',
      examType: 'Online Exam',
      examDate: '25 May 25',
      applicationForm: '15 Mar 25 - 10 May 25',
      resultAnnounce: '20 Jun 25',
      category: 'mass-comm'
    },
    {
      id: 'mica-2025',
      name: 'MICA 2025',
      fullName: 'Mudra Institute of Communications Ahmedabad',
      logo: '📺',
      examType: 'Online Exam',
      examDate: '30 May 25',
      applicationForm: '20 Mar 25 - 15 May 25',
      resultAnnounce: '25 Jun 25',
      category: 'mass-comm'
    },

    // Aviation
    {
      id: 'igrua-2025',
      name: 'IGRUA 2025',
      fullName: 'Indira Gandhi Rashtriya Uran Akademi',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: '20 Jun 25',
      applicationForm: '01 Apr 25 - 31 May 25',
      resultAnnounce: '15 Jul 25',
      category: 'aviation'
    },
    {
      id: 'dgca-cpl-2025',
      name: 'DGCA CPL 2025',
      fullName: 'Directorate General of Civil Aviation Commercial Pilot License',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: 'Multiple Dates',
      applicationForm: 'Ongoing',
      resultAnnounce: '30 Days after exam',
      category: 'aviation'
    },
    {
      id: 'nda-2025',
      name: 'NDA 2025',
      fullName: 'National Defence Academy',
      logo: '✈️',
      examType: 'Offline Exam',
      examDate: '16 Apr 25',
      applicationForm: '01 Jan 25 - 21 Jan 25',
      resultAnnounce: '28 May 25',
      category: 'aviation'
    },
    {
      id: 'afcat-2025',
      name: 'AFCAT 2025',
      fullName: 'Air Force Common Admission Test',
      logo: '✈️',
      examType: 'Online Exam',
      examDate: '23 Feb 25',
      applicationForm: '01 Dec 24 - 30 Dec 24',
      resultAnnounce: '31 Mar 25',
      category: 'aviation'
    },

    // Animation
    {
      id: 'nid-animation-2025',
      name: 'NID Animation 2025',
      fullName: 'National Institute of Design Animation Film Design',
      logo: '🎬',
      examType: 'Online Exam',
      examDate: '12 Jan 26',
      applicationForm: '01 Sep 25 - 31 Oct 25',
      resultAnnounce: '15 Feb 26',
      category: 'animation'
    },
    {
      id: 'ftii-2025',
      name: 'FTII 2025',
      fullName: 'Film and Television Institute of India',
      logo: '🎬',
      examType: 'Online Exam',
      examDate: '15 Jun 25',
      applicationForm: '01 Mar 25 - 31 May 25',
      resultAnnounce: '15 Jul 25',
      category: 'animation'
    },
    {
      id: 'satyajit-ray-2025',
      name: 'SRFTI 2025',
      fullName: 'Satyajit Ray Film and Television Institute',
      logo: '🎬',
      examType: 'Online Exam',
      examDate: '20 Jun 25',
      applicationForm: '10 Mar 25 - 05 Jun 25',
      resultAnnounce: '20 Jul 25',
      category: 'animation'
    },
    {
      id: 'arena-animation-2025',
      name: 'Arena Animation 2025',
      fullName: 'Arena Multimedia Entrance Test',
      logo: '🎬',
      examType: 'Online Exam',
      examDate: 'Multiple Dates',
      applicationForm: 'Ongoing',
      resultAnnounce: '15 Days after exam',
      category: 'animation'
    },

    // Class 12 Exams
    {
      id: 'cbse-class12-2025',
      name: 'CBSE Class 12 2025',
      fullName: 'Central Board of Secondary Education Class 12',
      logo: '📖',
      examType: 'Offline Exam',
      examDate: '15 Feb 25 - 04 Apr 25',
      applicationForm: '05 Sep 24 - 05 Oct 24',
      resultAnnounce: '20 May 25',
      category: 'class12'
    },
    {
      id: 'isc-class12-2025',
      name: 'ISC Class 12 2025',
      fullName: 'Indian School Certificate Examination',
      logo: '📖',
      examType: 'Offline Exam',
      examDate: '14 Feb 25 - 30 Mar 25',
      applicationForm: '15 Aug 24 - 15 Sep 24',
      resultAnnounce: '15 May 25',
      category: 'class12'
    },
    {
      id: 'up-board-class12-2025',
      name: 'UP Board Class 12 2025',
      fullName: 'Uttar Pradesh Board of High School and Intermediate Education',
      logo: '📖',
      examType: 'Offline Exam',
      examDate: '06 Feb 25 - 26 Feb 25',
      applicationForm: '10 Sep 24 - 10 Oct 24',
      resultAnnounce: '30 Apr 25',
      category: 'class12'
    },
    {
      id: 'bihar-board-class12-2025',
      name: 'Bihar Board Class 12 2025',
      fullName: 'Bihar School Examination Board Intermediate',
      logo: '📖',
      examType: 'Offline Exam',
      examDate: '01 Feb 25 - 15 Feb 25',
      applicationForm: '01 Sep 24 - 30 Sep 24',
      resultAnnounce: '25 Mar 25',
      category: 'class12'
    },

    // Class 10 Exams
    {
      id: 'cbse-class10-2025',
      name: 'CBSE Class 10 2025',
      fullName: 'Central Board of Secondary Education Class 10',
      logo: '📝',
      examType: 'Offline Exam',
      examDate: '15 Feb 25 - 28 Mar 25',
      applicationForm: '05 Sep 24 - 05 Oct 24',
      resultAnnounce: '15 May 25',
      category: 'class10'
    },
    {
      id: 'icse-class10-2025',
      name: 'ICSE Class 10 2025',
      fullName: 'Indian Certificate of Secondary Education',
      logo: '📝',
      examType: 'Offline Exam',
      examDate: '14 Feb 25 - 26 Mar 25',
      applicationForm: '15 Aug 24 - 15 Sep 24',
      resultAnnounce: '10 May 25',
      category: 'class10'
    },
    {
      id: 'up-board-class10-2025',
      name: 'UP Board Class 10 2025',
      fullName: 'Uttar Pradesh Board High School Examination',
      logo: '📝',
      examType: 'Offline Exam',
      examDate: '06 Feb 25 - 22 Feb 25',
      applicationForm: '10 Sep 24 - 10 Oct 24',
      resultAnnounce: '25 Apr 25',
      category: 'class10'
    },
    {
      id: 'bihar-board-class10-2025',
      name: 'Bihar Board Class 10 2025',
      fullName: 'Bihar School Examination Board Matric',
      logo: '📝',
      examType: 'Offline Exam',
      examDate: '17 Feb 25 - 25 Feb 25',
      applicationForm: '01 Sep 24 - 30 Sep 24',
      resultAnnounce: '20 Mar 25',
      category: 'class10'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    // Don't show any category by default
    window.scrollTo({ top: 0, behavior: 'smooth' }); // 👈 scroll to top on load
    this.filteredExams = [];
  }

  getExamsByCategory(category: string): ExamDetails[] {
    if (!this.selectedCategory) {
      return [];
    }
    return this.allExams
      .filter(exam => exam.category === category)
      .slice(0, 6);
  }

  getTotalExamsCount(category: string): number {
    return this.allExams.filter(exam => exam.category === category).length;
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    this.isSearchActive = false;
    this.searchQuery = '';
    
    setTimeout(() => {
      const element = document.getElementById(`category-${categoryId}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  viewAllExams(category: string): void {
    this.router.navigate(['/exams', category]);
  }

  searchExams(): void {
    if (this.searchQuery.trim()) {
      this.isSearchActive = true;
      this.selectedCategory = '';
      
      const query = this.searchQuery.toLowerCase();
      this.filteredExams = this.allExams.filter(exam => 
        exam.name.toLowerCase().includes(query) ||
        exam.fullName.toLowerCase().includes(query) ||
        exam.category.toLowerCase().includes(query)
      );
    } else {
      this.isSearchActive = false;
      this.filteredExams = [];
    }
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.isSearchActive = false;
    this.filteredExams = [];
  }

  viewExamDetails(examId: string): void {
    this.router.navigate(['/exams/details', examId]);
  }

  applyNow(examId: string): void {
    console.log('Apply for exam:', examId);
    // You can add actual navigation or external link here
    alert(`Redirecting to application page for ${examId}`);
  }

  viewApplicationProcess(examId: string): void {
    this.router.navigate(['/exams/details', examId], { 
      fragment: 'application-process' 
    });
  }

  viewExamPattern(examId: string): void {
    this.router.navigate(['/exams/details', examId], { 
      fragment: 'exam-pattern' 
    });
  }

  viewPreviousYearPaper(examId: string): void {
    this.router.navigate(['/exams/details', examId], { 
      fragment: 'previous-papers' 
    });
  }

  searchTopExam(examName: string): void {
    this.searchQuery = examName;
    this.searchExams();
  }
}