import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface University {
  id: string;
  name: string;
  location: string;
  country: string;
  ranking: string;
  image: string;
  type: string;
  tuitionRange: string;
  programs: string[];
  highlights: string[];
  acceptanceRate: string;
  studentCount: string;
  description: string;
}

interface Country {
  name: string;
  flag: string;
  universities: number;
  avgTuition: string;
  popularPrograms: string[];
}

interface Service {
  icon: string;
  title: string;
  description: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-university-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './university-selection.html',
  styleUrls: ['./university-selection.css']
})
export class UniversitySelectionComponent implements OnInit {
  @Output() close = new EventEmitter<void>();

  selectedUniversity: University | null = null;
  selectedCountry: string = 'All';

  countries: Country[] = [
    {
      name: 'USA',
      flag: '🇺🇸',
      universities: 150,
      avgTuition: '$30,000 - $60,000',
      popularPrograms: ['MBA', 'Computer Science', 'Engineering', 'Medicine']
    },
    {
      name: 'UK',
      flag: '🇬🇧',
      universities: 80,
      avgTuition: '£15,000 - £35,000',
      popularPrograms: ['Business', 'Law', 'Arts', 'Engineering']
    },
    {
      name: 'Canada',
      flag: '🇨🇦',
      universities: 60,
      avgTuition: 'CAD 15,000 - 35,000',
      popularPrograms: ['IT', 'Healthcare', 'Business', 'Engineering']
    },
    {
      name: 'Australia',
      flag: '🇦🇺',
      universities: 45,
      avgTuition: 'AUD 25,000 - 45,000',
      popularPrograms: ['Engineering', 'Medicine', 'Business', 'IT']
    },
    {
      name: 'Germany',
      flag: '🇩🇪',
      universities: 40,
      avgTuition: '€0 - €20,000',
      popularPrograms: ['Engineering', 'Technology', 'Sciences', 'Business']
    },
    {
      name: 'Ireland',
      flag: '🇮🇪',
      universities: 25,
      avgTuition: '€10,000 - €25,000',
      popularPrograms: ['Technology', 'Business', 'Pharmacy', 'Engineering']
    }
  ];

  services: Service[] = [
    {
      icon: '🎯',
      title: 'Personalized Matching',
      description: 'AI-powered algorithm matches you with universities based on your profile, preferences, and goals'
    },
    {
      icon: '📊',
      title: 'Detailed Analysis',
      description: 'Comprehensive reports on admission chances, program fit, and career prospects'
    },
    {
      icon: '💰',
      title: 'Scholarship Guidance',
      description: 'Find and apply for scholarships worth thousands of dollars to reduce costs'
    },
    {
      icon: '📝',
      title: 'Application Support',
      description: 'Expert help with essays, SOPs, recommendations, and complete application process'
    },
    {
      icon: '🎓',
      title: 'Program Comparison',
      description: 'Side-by-side comparison of programs, curriculum, faculty, and career outcomes'
    },
    {
      icon: '🌍',
      title: 'Global Network',
      description: 'Access to 500+ partner universities across 50+ countries worldwide'
    }
  ];

  steps: Step[] = [
    {
      number: '01',
      title: 'Profile Assessment',
      description: 'Complete our comprehensive profile assessment covering academics, test scores, interests, and career goals',
      icon: '📋'
    },
    {
      number: '02',
      title: 'University Shortlisting',
      description: 'Receive personalized university recommendations with reach, match, and safety options',
      icon: '🎯'
    },
    {
      number: '03',
      title: 'Program Research',
      description: 'Deep dive into programs, curriculum, faculty, facilities, and alumni outcomes',
      icon: '🔍'
    },
    {
      number: '04',
      title: 'Application Strategy',
      description: 'Create a strategic application timeline with deadlines, requirements, and priority schools',
      icon: '📅'
    },
    {
      number: '05',
      title: 'Decision Support',
      description: 'Compare offers, evaluate costs, and make the final informed decision',
      icon: '✅'
    }
  ];

  universities: University[] = [
    {
      id: 'uni-1',
      name: 'Harvard University',
      location: 'Cambridge, Massachusetts',
      country: 'USA',
      ranking: '#1 US News',
      image: '🏛️',
      type: 'Private',
      tuitionRange: '$54,000/year',
      programs: ['Business', 'Law', 'Medicine', 'Engineering', 'Arts & Sciences'],
      highlights: [
        'World-renowned faculty',
        '98% employment rate',
        '$40B endowment',
        'Global alumni network'
      ],
      acceptanceRate: '3.4%',
      studentCount: '23,000',
      description: 'Harvard University is the oldest institution of higher learning in the United States and one of the most prestigious universities in the world. Known for academic excellence and groundbreaking research.'
    },
    {
      id: 'uni-2',
      name: 'Stanford University',
      location: 'Stanford, California',
      country: 'USA',
      ranking: '#3 US News',
      image: '🌲',
      type: 'Private',
      tuitionRange: '$56,000/year',
      programs: ['Computer Science', 'Engineering', 'Business', 'Medicine', 'Law'],
      highlights: [
        'Silicon Valley location',
        'Top innovation hub',
        'Strong industry ties',
        'Entrepreneurial culture'
      ],
      acceptanceRate: '3.9%',
      studentCount: '17,000',
      description: 'Located in the heart of Silicon Valley, Stanford is a leader in technology, innovation, and entrepreneurship. The university has produced countless successful startups and tech leaders.'
    },
    {
      id: 'uni-3',
      name: 'MIT',
      location: 'Cambridge, Massachusetts',
      country: 'USA',
      ranking: '#2 US News',
      image: '🔬',
      type: 'Private',
      tuitionRange: '$55,000/year',
      programs: ['Engineering', 'Computer Science', 'Physics', 'Mathematics', 'Business'],
      highlights: [
        'Top STEM programs',
        'Cutting-edge research',
        '93 Nobel laureates',
        'Strong startup ecosystem'
      ],
      acceptanceRate: '4.1%',
      studentCount: '11,500',
      description: 'MIT is a world leader in science, technology, and innovation. Known for rigorous academics and groundbreaking research that shapes the future of technology.'
    },
    {
      id: 'uni-4',
      name: 'University of Oxford',
      location: 'Oxford',
      country: 'UK',
      ranking: '#1 UK',
      image: '🎓',
      type: 'Public',
      tuitionRange: '£26,000/year',
      programs: ['Law', 'Medicine', 'Philosophy', 'Business', 'Sciences'],
      highlights: [
        '900+ years of history',
        'Tutorial system',
        'Rhodes Scholarship',
        '72 Nobel laureates'
      ],
      acceptanceRate: '17.5%',
      studentCount: '24,000',
      description: 'Oxford is the oldest university in the English-speaking world and one of the most prestigious institutions globally. Known for its tutorial system and academic excellence.'
    },
    {
      id: 'uni-5',
      name: 'University of Cambridge',
      location: 'Cambridge',
      country: 'UK',
      ranking: '#2 UK',
      image: '🏰',
      type: 'Public',
      tuitionRange: '£24,000/year',
      programs: ['Sciences', 'Engineering', 'Medicine', 'Law', 'Mathematics'],
      highlights: [
        '800+ years of tradition',
        '121 Nobel laureates',
        'World-class research',
        'Collegiate system'
      ],
      acceptanceRate: '21%',
      studentCount: '23,000',
      description: 'Cambridge has produced some of the greatest minds in history. Known for excellence in sciences, mathematics, and research with a strong collegiate tradition.'
    },
    {
      id: 'uni-6',
      name: 'University of Toronto',
      location: 'Toronto, Ontario',
      country: 'Canada',
      ranking: '#1 Canada',
      image: '🍁',
      type: 'Public',
      tuitionRange: 'CAD 45,000/year',
      programs: ['Computer Science', 'Engineering', 'Business', 'Medicine', 'Life Sciences'],
      highlights: [
        'Top research university',
        'Diverse student body',
        'Toronto location',
        'Strong co-op programs'
      ],
      acceptanceRate: '43%',
      studentCount: '91,000',
      description: 'Canada\'s largest and most diverse university, located in the vibrant city of Toronto. Known for research excellence and strong industry connections.'
    },
    {
      id: 'uni-7',
      name: 'University of British Columbia',
      location: 'Vancouver, BC',
      country: 'Canada',
      ranking: '#2 Canada',
      image: '🏔️',
      type: 'Public',
      tuitionRange: 'CAD 42,000/year',
      programs: ['Engineering', 'Business', 'Sciences', 'Forestry', 'Arts'],
      highlights: [
        'Beautiful campus',
        'Research intensive',
        'Strong sustainability focus',
        'Pacific Rim connections'
      ],
      acceptanceRate: '52%',
      studentCount: '66,000',
      description: 'UBC offers a stunning campus setting with world-class academics. Known for research excellence and commitment to sustainability and innovation.'
    },
    {
      id: 'uni-8',
      name: 'University of Melbourne',
      location: 'Melbourne, Victoria',
      country: 'Australia',
      ranking: '#1 Australia',
      image: '🦘',
      type: 'Public',
      tuitionRange: 'AUD 44,000/year',
      programs: ['Medicine', 'Law', 'Business', 'Engineering', 'Arts'],
      highlights: [
        'Top-ranked globally',
        'Research excellence',
        'Melbourne lifestyle',
        'Strong employability'
      ],
      acceptanceRate: '70%',
      studentCount: '51,000',
      description: 'Australia\'s leading university, located in one of the world\'s most livable cities. Known for research impact and strong graduate outcomes.'
    },
    {
      id: 'uni-9',
      name: 'Technical University of Munich',
      location: 'Munich, Bavaria',
      country: 'Germany',
      ranking: '#1 Germany',
      image: '⚙️',
      type: 'Public',
      tuitionRange: '€0/year',
      programs: ['Engineering', 'Computer Science', 'Natural Sciences', 'Medicine', 'Business'],
      highlights: [
        'Free tuition',
        'Strong industry links',
        'Research excellence',
        'International environment'
      ],
      acceptanceRate: '8%',
      studentCount: '45,000',
      description: 'One of Europe\'s top technical universities with strong industry connections and virtually free tuition. Leading in engineering and technology research.'
    },
    {
      id: 'uni-10',
      name: 'Trinity College Dublin',
      location: 'Dublin',
      country: 'Ireland',
      ranking: '#1 Ireland',
      image: '☘️',
      type: 'Public',
      tuitionRange: '€16,000/year',
      programs: ['Computer Science', 'Business', 'Medicine', 'Pharmacy', 'Arts'],
      highlights: [
        '430+ years of excellence',
        'Tech hub location',
        'Strong multinational ties',
        'Beautiful historic campus'
      ],
      acceptanceRate: '35%',
      studentCount: '18,000',
      description: 'Ireland\'s oldest and most prestigious university, located in the heart of Dublin\'s tech and business hub. Known for academic excellence and innovation.'
    },
    {
      id: 'uni-11',
      name: 'ETH Zurich',
      location: 'Zurich',
      country: 'Germany',
      ranking: '#6 Europe',
      image: '🏔️',
      type: 'Public',
      tuitionRange: 'CHF 730/semester',
      programs: ['Engineering', 'Natural Sciences', 'Mathematics', 'Computer Science', 'Architecture'],
      highlights: [
        'Low tuition fees',
        '21 Nobel laureates',
        'Einstein\'s alma mater',
        'Top research output'
      ],
      acceptanceRate: '27%',
      studentCount: '22,000',
      description: 'Swiss Federal Institute of Technology is one of the world\'s leading universities for science and technology, with incredibly affordable tuition.'
    },
    {
      id: 'uni-12',
      name: 'National University of Singapore',
      location: 'Singapore',
      country: 'Singapore',
      ranking: '#1 Asia',
      image: '🏙️',
      type: 'Public',
      tuitionRange: 'SGD 32,000/year',
      programs: ['Engineering', 'Computer Science', 'Business', 'Law', 'Medicine'],
      highlights: [
        'Asia\'s top university',
        'Global city-state',
        'Strong research focus',
        'Excellent career prospects'
      ],
      acceptanceRate: '5%',
      studentCount: '39,000',
      description: 'NUS is Asia\'s leading university, offering world-class education in a global hub. Known for innovation, research, and strong industry connections.'
    }
  ];

  ngOnInit(): void {
  }

  // onClose(): void {
  //   this.close.emit();
  // }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  filterByCountry(country: string): void {
    this.selectedCountry = country;
  }

  getFilteredUniversities(): University[] {
    if (this.selectedCountry === 'All') {
      return this.universities;
    }
    return this.universities.filter(uni => uni.country === this.selectedCountry);
  }

  openUniversityDetails(university: University): void {
    this.selectedUniversity = university;
  }

  closeUniversityDetails(): void {
    this.selectedUniversity = null;
  }

  applyNow(university: University): void {
    console.log('Applying to:', university.name);
    alert(`Great choice! Our counselors will contact you shortly to discuss ${university.name} application.`);
  }
   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
}