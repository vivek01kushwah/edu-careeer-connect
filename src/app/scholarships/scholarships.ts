// scholarships.component.ts
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Scholarship {
  id: number;
  name: string;
  provider: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  country: string;
  level: string;
  field: string;
  type: string;
  logo?: string;
  description: string;
}

@Component({
  selector: 'app-scholarships',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './scholarships.html',
  styleUrls: ['./scholarships.css']
})
export class ScholarshipsComponent implements OnInit {
    @Output() close = new EventEmitter<void>();  // ⬅️ ADD THIS
  scholarships: Scholarship[] = [
    {
      id: 1,
      name: 'Fulbright Foreign Student Program',
      provider: 'US Department of State',
      amount: 'Full Funding',
      deadline: '2025-12-31',
      eligibility: ['Graduate students', 'Young professionals', 'Artists'],
      country: 'USA',
      level: 'Masters',
      field: 'All Fields',
      type: 'Merit-Based',
      description: 'The Fulbright Program provides funding for graduate study, research, and teaching opportunities in the United States.'
    },
    {
      id: 2,
      name: 'Chevening Scholarships',
      provider: 'UK Government',
      amount: 'Full Funding',
      deadline: '2025-11-07',
      eligibility: ['Professionals', 'Work experience required', 'Leadership potential'],
      country: 'UK',
      level: 'Masters',
      field: 'All Fields',
      type: 'Merit-Based',
      description: 'UK government global scholarship programme that offers future leaders the opportunity to study in the UK.'
    },
    {
      id: 3,
      name: 'DAAD Scholarships',
      provider: 'German Academic Exchange Service',
      amount: '€850-€1,200/month',
      deadline: '2025-10-31',
      eligibility: ['Bachelor degree', 'Good academic record', 'German language skills'],
      country: 'Germany',
      level: 'Masters',
      field: 'Engineering, Science',
      type: 'Merit-Based',
      description: 'DAAD offers various scholarship programs for international students to study in Germany.'
    },
    {
      id: 4,
      name: 'Australia Awards Scholarships',
      provider: 'Australian Government',
      amount: 'Full Funding',
      deadline: '2025-04-30',
      eligibility: ['Developing country nationals', 'Work experience', 'Leadership qualities'],
      country: 'Australia',
      level: 'Masters, PhD',
      field: 'All Fields',
      type: 'Merit-Based',
      description: 'Long-term development awards to study at participating Australian universities and Technical and Further Education institutions.'
    },
    {
      id: 5,
      name: 'Eiffel Excellence Scholarship',
      provider: 'French Ministry of Europe and Foreign Affairs',
      amount: '€1,181-€1,400/month',
      deadline: '2026-01-10',
      eligibility: ['Under 30 years (Masters)', 'Under 35 years (PhD)', 'Top students'],
      country: 'France',
      level: 'Masters, PhD',
      field: 'Engineering, Science, Law, Economics',
      type: 'Merit-Based',
      description: 'Enables French higher education institutions to attract top foreign students to Masters and PhD programs.'
    },
    {
      id: 6,
      name: 'Swedish Institute Scholarships',
      provider: 'Swedish Institute',
      amount: 'Full Tuition + Living allowance',
      deadline: '2026-02-20',
      eligibility: ['Developing countries', 'Work experience', 'Leadership commitment'],
      country: 'Sweden',
      level: 'Masters',
      field: 'All Fields',
      type: 'Merit-Based',
      description: 'Scholarships for global professionals to pursue a full-time Masters programme in Sweden.'
    },
    {
      id: 7,
      name: 'Gates Cambridge Scholarships',
      provider: 'Bill and Melinda Gates Foundation',
      amount: 'Full Funding',
      deadline: '2025-12-05',
      eligibility: ['Outstanding intellectual ability', 'Leadership potential', 'Commitment to improving lives'],
      country: 'UK',
      level: 'PhD, Masters',
      field: 'All Fields',
      type: 'Merit-Based',
      description: 'One of the most prestigious international scholarships for postgraduate study at the University of Cambridge.'
    },
    {
      id: 8,
      name: 'Erasmus Mundus Joint Masters',
      provider: 'European Commission',
      amount: '€1,400/month + tuition',
      deadline: 'Varies by program',
      eligibility: ['Bachelor degree', 'Strong academic record', 'Language requirements'],
      country: 'Europe (Multiple)',
      level: 'Masters',
      field: 'Various',
      type: 'Merit-Based',
      description: 'Integrated international study programmes jointly delivered by an international consortium of higher education institutions.'
    }
  ];

  filteredScholarships: Scholarship[] = [];
  
  // Filter options
  countries: string[] = [];
  levels: string[] = [];
  fields: string[] = [];
  types: string[] = [];

  // Selected filters
  selectedCountry: string = '';
  selectedLevel: string = '';
  selectedField: string = '';
  selectedType: string = '';
  searchQuery: string = '';

  // UI state
  showFilters: boolean = false;

  ngOnInit(): void {
    this.initializeFilters();
    this.filteredScholarships = [...this.scholarships];
  }

  initializeFilters(): void {
    this.countries = [...new Set(this.scholarships.map(s => s.country))];
    this.levels = [...new Set(this.scholarships.flatMap(s => s.level.split(', ')))];
    this.fields = [...new Set(this.scholarships.map(s => s.field))];
    this.types = [...new Set(this.scholarships.map(s => s.type))];
  }

  applyFilters(): void {
    this.filteredScholarships = this.scholarships.filter(scholarship => {
      const matchesCountry = !this.selectedCountry || scholarship.country === this.selectedCountry;
      const matchesLevel = !this.selectedLevel || scholarship.level.includes(this.selectedLevel);
      const matchesField = !this.selectedField || scholarship.field === this.selectedField;
      const matchesType = !this.selectedType || scholarship.type === this.selectedType;
      const matchesSearch = !this.searchQuery || 
        scholarship.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        scholarship.provider.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        scholarship.description.toLowerCase().includes(this.searchQuery.toLowerCase());

      return matchesCountry && matchesLevel && matchesField && matchesType && matchesSearch;
    });
  }

  resetFilters(): void {
    this.selectedCountry = '';
    this.selectedLevel = '';
    this.selectedField = '';
    this.selectedType = '';
    this.searchQuery = '';
    this.filteredScholarships = [...this.scholarships];
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  getDeadlineStatus(deadline: string): string {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'expired';
    if (diffDays <= 30) return 'urgent';
    return 'active';
  }

  formatDeadline(deadline: string): string {
    const date = new Date(deadline);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
  
   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }
  
}