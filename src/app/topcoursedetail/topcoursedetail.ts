import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface CourseDetail {
  title: string;
  fullName: string;
  duration: string;
  eligibility: string;
  description: string;
  careerOptions: string[];
  topColleges: string[];
  averageFees: string;
  highlights: string[];
}

@Component({
  selector: 'app-topcoursedetail',
  imports: [CommonModule],
  templateUrl: './topcoursedetail.html',
  styleUrl: './topcoursedetail.css',
  standalone: true
})
export class Topcoursedetail implements OnInit {
  courseDetail: CourseDetail | null = null;
  courseId: string = '';

  private courseData: { [key: string]: CourseDetail } = {
    'be-btech': {
      title: 'BE/B.Tech',
      fullName: 'Bachelor of Engineering / Bachelor of Technology',
      duration: '4 Years',
      eligibility: '10+2 with Physics, Chemistry, and Mathematics',
      description: 'Bachelor of Engineering (BE) or Bachelor of Technology (B.Tech) is an undergraduate academic degree program in engineering and technology. This course provides students with technical knowledge and skills in various engineering disciplines.',
      careerOptions: ['Software Engineer', 'Mechanical Engineer', 'Civil Engineer', 'Electrical Engineer', 'Data Scientist', 'Project Manager'],
      topColleges: ['IIT Delhi', 'IIT Bombay', 'IIT Madras', 'NIT Trichy', 'BITS Pilani', 'VIT Vellore'],
      averageFees: '₹2,00,000 - ₹15,00,000 per year',
      highlights: ['High demand in industry', 'Diverse specializations available', 'Good placement opportunities', 'Option for higher studies']
    },
    'ba': {
      title: 'BA',
      fullName: 'Bachelor of Arts',
      duration: '3 Years',
      eligibility: '10+2 in any stream',
      description: 'Bachelor of Arts is an undergraduate degree in liberal arts, humanities, and social sciences. It offers diverse subjects like History, Political Science, Economics, English, Psychology, and more.',
      careerOptions: ['Teacher', 'Content Writer', 'Journalist', 'Civil Services', 'HR Manager', 'Social Worker'],
      topColleges: ['St. Stephens College Delhi', 'Hindu College Delhi', 'Loyola College Chennai', 'Christ University Bangalore', 'Presidency College Kolkata'],
      averageFees: '₹10,000 - ₹2,00,000 per year',
      highlights: ['Wide range of subjects', 'Foundation for civil services', 'Affordable education', 'Flexible career options']
    },
    'bsc': {
      title: 'B.Sc',
      fullName: 'Bachelor of Science',
      duration: '3 Years',
      eligibility: '10+2 with Science stream',
      description: 'Bachelor of Science is an undergraduate degree focusing on science subjects like Physics, Chemistry, Mathematics, Biology, Computer Science, and more.',
      careerOptions: ['Research Scientist', 'Lab Technician', 'Data Analyst', 'Quality Control Analyst', 'Science Teacher', 'Pharmaceutical Specialist'],
      topColleges: ['St. Xaviers College Mumbai', 'Loyola College Chennai', 'Hansraj College Delhi', 'Fergusson College Pune', 'Presidency College Bangalore'],
      averageFees: '₹20,000 - ₹3,00,000 per year',
      highlights: ['Strong science foundation', 'Research opportunities', 'Gateway to MSc and PhD', 'Industry-relevant skills']
    },
    'mba-pgdm': {
      title: 'MBA/PGDM',
      fullName: 'Master of Business Administration / Post Graduate Diploma in Management',
      duration: '2 Years',
      eligibility: 'Bachelor\'s degree in any discipline with minimum 50% marks',
      description: 'MBA/PGDM is a postgraduate management program that develops business and management skills. It covers areas like Marketing, Finance, HR, Operations, and Strategy.',
      careerOptions: ['Business Analyst', 'Marketing Manager', 'Finance Manager', 'HR Manager', 'Operations Manager', 'Management Consultant'],
      topColleges: ['IIM Ahmedabad', 'IIM Bangalore', 'IIM Calcutta', 'XLRI Jamshedpur', 'FMS Delhi', 'ISB Hyderabad'],
      averageFees: '₹5,00,000 - ₹25,00,000 for 2 years',
      highlights: ['High ROI', 'Leadership development', 'Excellent placement records', 'Global career opportunities']
    },
    'msc': {
      title: 'M.Sc',
      fullName: 'Master of Science',
      duration: '2 Years',
      eligibility: 'Bachelor\'s degree in relevant Science field',
      description: 'Master of Science is a postgraduate degree that provides advanced knowledge in science subjects. It emphasizes research, practical skills, and specialized knowledge.',
      careerOptions: ['Research Scientist', 'University Professor', 'Lab Manager', 'Data Scientist', 'Biotechnologist', 'Environmental Consultant'],
      topColleges: ['IISc Bangalore', 'JNU Delhi', 'University of Delhi', 'BHU Varanasi', 'University of Hyderabad'],
      averageFees: '₹30,000 - ₹4,00,000 for 2 years',
      highlights: ['Research-focused curriculum', 'PhD opportunities', 'Specialized expertise', 'Academic and industry careers']
    },
    'me-mtech': {
      title: 'ME/M.Tech',
      fullName: 'Master of Engineering / Master of Technology',
      duration: '2 Years',
      eligibility: 'B.E./B.Tech degree in relevant field',
      description: 'Master of Engineering or Master of Technology is a postgraduate program offering advanced technical knowledge and specialization in various engineering domains.',
      careerOptions: ['Senior Engineer', 'Research Engineer', 'Technical Consultant', 'Project Lead', 'Design Engineer', 'Professor'],
      topColleges: ['IIT Bombay', 'IIT Delhi', 'IIT Kanpur', 'NIT Trichy', 'IIIT Hyderabad', 'BITS Pilani'],
      averageFees: '₹1,00,000 - ₹8,00,000 for 2 years',
      highlights: ['Advanced technical skills', 'Higher salary packages', 'Research opportunities', 'Industry collaboration']
    },
    'ma': {
      title: 'MA',
      fullName: 'Master of Arts',
      duration: '2 Years',
      eligibility: 'Bachelor\'s degree in relevant Arts/Humanities field',
      description: 'Master of Arts is a postgraduate degree in humanities and social sciences. It offers in-depth study and research in subjects like History, English, Political Science, Psychology, and more.',
      careerOptions: ['Assistant Professor', 'Content Strategist', 'Museum Curator', 'Policy Analyst', 'Counselor', 'Researcher'],
      topColleges: ['JNU Delhi', 'DU Delhi', 'Jadavpur University', 'Jamia Millia Islamia', 'University of Hyderabad'],
      averageFees: '₹20,000 - ₹2,00,000 for 2 years',
      highlights: ['Critical thinking skills', 'Research methodology', 'PhD pathway', 'Teaching opportunities']
    },
    'polytechnic': {
      title: 'Polytechnic',
      fullName: 'Diploma in Engineering',
      duration: '3 Years',
      eligibility: '10th pass with Science and Mathematics',
      description: 'Polytechnic diploma is a technical course that provides practical and job-oriented skills in various engineering fields. It\'s a shorter alternative to engineering degrees.',
      careerOptions: ['Junior Engineer', 'Technical Assistant', 'Site Supervisor', 'Quality Inspector', 'Maintenance Engineer', 'CAD Operator'],
      topColleges: ['Government Polytechnics in various states', 'L&T Institute', 'Bharati Vidyapeeth Polytechnic', 'MSIT Polytechnic'],
      averageFees: '₹10,000 - ₹1,00,000 per year',
      highlights: ['Quick entry to job market', 'Practical skills', 'Lateral entry to B.Tech', 'Government job opportunities']
    },
    'be-btech-lateral': {
      title: 'BE/B.Tech Lateral',
      fullName: 'Bachelor of Engineering / Technology (Lateral Entry)',
      duration: '3 Years',
      eligibility: 'Diploma in Engineering or B.Sc with Mathematics',
      description: 'Lateral entry program allows diploma holders to directly enter the second year of B.Tech/BE programs, saving one year and providing a degree qualification.',
      careerOptions: ['Software Developer', 'Design Engineer', 'Production Engineer', 'Quality Analyst', 'Technical Consultant', 'System Administrator'],
      topColleges: ['IITs', 'NITs', 'State Technical Universities', 'Private Engineering Colleges'],
      averageFees: '₹1,50,000 - ₹12,00,000 for 3 years',
      highlights: ['Time-saving route', 'Degree qualification', 'Better career prospects', 'Higher education opportunities']
    },
    'mphil-phd-science': {
      title: 'M.Phil/Ph.D in Science',
      fullName: 'Master of Philosophy / Doctor of Philosophy in Science',
      duration: '2-5 Years',
      eligibility: 'Master\'s degree in relevant Science field with minimum 55% marks',
      description: 'M.Phil/Ph.D programs are advanced research degrees in science disciplines. They focus on original research, developing new knowledge, and contributing to scientific advancement.',
      careerOptions: ['Research Scientist', 'University Professor', 'R&D Manager', 'Scientific Consultant', 'Postdoctoral Researcher', 'Industry Researcher'],
      topColleges: ['IISc Bangalore', 'TIFR Mumbai', 'IITs', 'IISER Pune', 'JNU Delhi', 'CSIR Labs'],
      averageFees: '₹20,000 - ₹2,00,000 per year (many with fellowships)',
      highlights: ['Research excellence', 'Fellowship opportunities', 'Academic career path', 'International collaboration']
    },
    'bcom': {
      title: 'B.Com',
      fullName: 'Bachelor of Commerce',
      duration: '3 Years',
      eligibility: '10+2 with Commerce (any stream accepted in some colleges)',
      description: 'Bachelor of Commerce is an undergraduate degree focusing on commerce, accounting, finance, taxation, and business studies. It prepares students for careers in finance and business.',
      careerOptions: ['Accountant', 'Tax Consultant', 'Financial Analyst', 'Bank Manager', 'Company Secretary', 'Auditor'],
      topColleges: ['SRCC Delhi', 'Hindu College Delhi', 'Loyola College Chennai', 'Christ University Bangalore', 'Narsee Monjee Mumbai'],
      averageFees: '₹15,000 - ₹3,00,000 per year',
      highlights: ['Commerce expertise', 'CA/CS foundation', 'Banking sector opportunities', 'Versatile career options']
    },
    'md': {
      title: 'MD',
      fullName: 'Doctor of Medicine',
      duration: '3 Years',
      eligibility: 'MBBS degree with NEET PG qualification',
      description: 'MD is a postgraduate medical degree that provides specialization in various medical fields. It involves advanced clinical training, research, and patient care.',
      careerOptions: ['Medical Specialist', 'Hospital Consultant', 'Medical Researcher', 'Professor of Medicine', 'Private Practitioner', 'Healthcare Administrator'],
      topColleges: ['AIIMS Delhi', 'PGI Chandigarh', 'CMC Vellore', 'JIPMER Puducherry', 'SGPGI Lucknow', 'KGMU Lucknow'],
      averageFees: '₹50,000 - ₹20,00,000 for 3 years',
      highlights: ['Medical specialization', 'High earning potential', 'Respect and prestige', 'Serving society']
    },
    'bba-bms': {
      title: 'BBA/BMS',
      fullName: 'Bachelor of Business Administration / Bachelor of Management Studies',
      duration: '3 Years',
      eligibility: '10+2 in any stream',
      description: 'BBA/BMS is an undergraduate management program that provides foundational knowledge in business administration, management principles, and entrepreneurship.',
      careerOptions: ['Business Analyst', 'Marketing Executive', 'HR Executive', 'Operations Manager', 'Entrepreneur', 'Sales Manager'],
      topColleges: ['Shaheed Sukhdev College Delhi', 'Christ University Bangalore', 'NMIMS Mumbai', 'Symbiosis Pune', 'Amity University'],
      averageFees: '₹50,000 - ₹5,00,000 per year',
      highlights: ['Management foundation', 'Entrepreneurship focus', 'MBA pathway', 'Industry exposure']
    },
    'mphil-phd-arts': {
      title: 'M.Phil/Ph.D in Arts',
      fullName: 'Master of Philosophy / Doctor of Philosophy in Arts',
      duration: '2-5 Years',
      eligibility: 'Master\'s degree in relevant Arts/Humanities field with minimum 55% marks',
      description: 'M.Phil/Ph.D in Arts are advanced research programs in humanities and social sciences. They involve original research, critical analysis, and scholarly contribution.',
      careerOptions: ['Professor', 'Research Scholar', 'Policy Researcher', 'Cultural Consultant', 'Author', 'Think Tank Analyst'],
      topColleges: ['JNU Delhi', 'DU Delhi', 'Jamia Millia Islamia', 'University of Hyderabad', 'Jadavpur University'],
      averageFees: '₹15,000 - ₹1,50,000 per year (fellowships available)',
      highlights: ['Research expertise', 'Academic career', 'UGC NET exemption', 'Intellectual contribution']
    },
    'mphil-phd-engineering': {
      title: 'M.Phil/Ph.D in Engineering',
      fullName: 'Master of Philosophy / Doctor of Philosophy in Engineering',
      duration: '3-5 Years',
      eligibility: 'M.Tech/M.E. degree or equivalent with minimum 60% marks',
      description: 'Ph.D in Engineering is the highest academic degree in engineering disciplines. It focuses on advanced research, innovation, and development of new technologies.',
      careerOptions: ['Research Scientist', 'Professor', 'Principal Engineer', 'R&D Head', 'Technology Consultant', 'Innovation Manager'],
      topColleges: ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'IISc Bangalore', 'BITS Pilani', 'IIT Kharagpur'],
      averageFees: '₹50,000 - ₹3,00,000 per year (many with fellowships)',
      highlights: ['Cutting-edge research', 'High-level expertise', 'Academic leadership', 'Industry innovation']
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.route.params.subscribe(params => {
      this.courseId = params['id'];
      this.courseDetail = this.courseData[this.courseId];
      
      if (!this.courseDetail) {
        this.router.navigate(['/']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}