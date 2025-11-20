import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';


interface College {
  rank: number;
  name: string;
  shortName: string;
  location: string;
  state: string;
  logo: string;
  cdScore: number;
  naacGrade?: string;
  courseFee: {
    amount: string;
    course: string;
    duration: string;
  };
  placement: {
    averagePackage: string;
    highestPackage: string;
    placementRate?: string;
  };
  rating: number;
  reviewCount: number;
  bestIn: string;
  rankings: Array<{
    rank: string;
    total: string;
    agency: string;
    year: string;
  }>;
  approvals: string[];
}

@Component({
  selector: 'app-top-colleges',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './top-colleges.html',
  styleUrls: ['./top-colleges.css']
})
export class TopCollegesComponent implements OnInit {
  colleges: College[] = [];
  filteredColleges: College[] = [];
  sortBy: string = 'popularity';
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;

  ngOnInit(): void {
    this.loadColleges();
    this.applyFilters();
     window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  loadColleges(): void {
    // Sample data based on the provided college list
    this.colleges = [
      {
        rank: 1,
        name: 'Indian Institute of Management',
        shortName: 'IIMA',
        location: 'Ahmedabad',
        state: 'Gujarat',
        logo: '/',
        cdScore: 1988,
        naacGrade: 'A++',
        courseFee: {  
          amount: '₹27,50,000',
          course: 'MBA/PGDM',
          duration: 'Total Fees'
        },
        placement: {
          averagePackage: '₹35,22,591',
          highestPackage: '₹1,10,00,000',
          placementRate: '100%'
        },
        rating: 4.5,
        reviewCount: 58,
        bestIn: 'Placements',
        rankings: [
          { rank: '428', total: '2000', agency: 'CWUR', year: '2025' }
        ],
        approvals: ['UGC']
      },
      {
        rank: 2,
        name: 'Indian Institute of Technology',
        shortName: 'IIT Bombay',
        location: 'Mumbai',
        state: 'Maharashtra',
        logo: 'assets/logos/iitb.png',
        cdScore: 1851,
        courseFee: {
          amount: '₹2,36,000',
          course: 'BE/B.Tech',
          duration: '1st Year Fees'
        },
        placement: {
          averagePackage: '₹23,50,000',
          highestPackage: '₹1,00,00,000',
          placementRate: '90%'
        },
        rating: 4.4,
        reviewCount: 402,
        bestIn: 'Social Life',
        rankings: [
          { rank: '129', total: '1401', agency: 'QS', year: '2026' }
        ],
        approvals: ['AICTE', 'UGC']
      },
      {
        rank: 3,
        name: 'All India Institute of Medical Sciences',
        shortName: 'AIIMS',
        location: 'New Delhi',
        state: 'Delhi NCR',
        logo: 'assets/logos/aiims.png',
        cdScore: 1950,
        courseFee: {
          amount: '₹1,628',
          course: 'MBBS',
          duration: 'Total Fees'
        },
        placement: {
          averagePackage: '-',
          highestPackage: '-'
        },
        rating: 4.3,
        reviewCount: 254,
        bestIn: 'Infrastructure',
        rankings: [
          { rank: '8', total: '200', agency: 'NIRF', year: '2025' }
        ],
        approvals: ['MCI', 'UGC']
      },
      {
        rank: 4,
        name: 'National Law School of India University',
        shortName: 'NLSIU',
        location: 'Bangalore',
        state: 'Karnataka',
        logo: 'assets/logos/nlsiu.png',
        cdScore: 1960,
        courseFee: {
          amount: '₹4,54,500',
          course: 'LLB',
          duration: '1st Year Fees'
        },
        placement: {
          averagePackage: '-',
          highestPackage: '₹18,00,000'
        },
        rating: 4.4,
        reviewCount: 29,
        bestIn: 'Faculty',
        rankings: [
          { rank: '1', total: '98', agency: 'Collegedunia', year: '2025' }
        ],
        approvals: ['BCI', 'UGC']
      },
      {
        rank: 5,
        name: 'Indian Institute of Technology',
        shortName: 'IIT Delhi',
        location: 'New Delhi',
        state: 'Delhi NCR',
        logo: 'assets/logos/iitd.png',
        cdScore: 1818,
        courseFee: {
          amount: '₹2,27,750',
          course: 'BE/B.Tech',
          duration: '1st Year Fees'
        },
        placement: {
          averagePackage: '₹25,82,000',
          highestPackage: '₹2,00,00,000'
        },
        rating: 4.3,
        reviewCount: 993,
        bestIn: 'Social Life',
        rankings: [
          { rank: '123', total: '1401', agency: 'QS', year: '2026' }
        ],
        approvals: ['AICTE', 'UGC']
      },
      {
        rank: 6,
        name: 'Indian Institute of Management',
        shortName: 'IIM Calcutta',
        location: 'Kolkata',
        state: 'West Bengal',
        logo: 'assets/logos/iimc.png',
        cdScore: 1987,
        courseFee: {
          amount: '₹25,00,000',
          course: 'PGDM',
          duration: 'Total Fees'
        },
        placement: {
          averagePackage: '₹34,23,000',
          highestPackage: '₹1,45,00,000',
          placementRate: '100%'
        },
        rating: 4.4,
        reviewCount: 88,
        bestIn: 'Placements',
        rankings: [
          { rank: '1448', total: '2000', agency: 'CWUR', year: '2025' }
        ],
        approvals: ['UGC', 'AACSB', 'AMBA']
      }
    ];

    this.totalPages = Math.ceil(this.colleges.length / this.itemsPerPage);
  }

  applyFilters(): void {
    this.filteredColleges = [...this.colleges];
    
    // Apply sorting
    switch(this.sortBy) {
      case 'rating':
        this.filteredColleges.sort((a, b) => b.rating - a.rating);
        break;
      case 'highestFees':
        this.filteredColleges.sort((a, b) => {
          const aFee = parseInt(a.courseFee.amount.replace(/[₹,]/g, ''));
          const bFee = parseInt(b.courseFee.amount.replace(/[₹,]/g, ''));
          return bFee - aFee;
        });
        break;
      case 'lowestFees':
        this.filteredColleges.sort((a, b) => {
          const aFee = parseInt(a.courseFee.amount.replace(/[₹,]/g, ''));
          const bFee = parseInt(b.courseFee.amount.replace(/[₹,]/g, ''));
          return aFee - bFee;
        });
        break;
      default:
        // Keep original ranking order
        this.filteredColleges.sort((a, b) => a.rank - b.rank);
    }
  }

  onSortChange(event: any): void {
    this.sortBy = event.target.value;
    this.applyFilters();
  }

  getPaginatedColleges(): College[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredColleges.slice(startIndex, endIndex);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  getStars(rating: number): boolean[] {
    return Array(5).fill(false).map((_, i) => i < Math.floor(rating));
  }

  getHalfStar(rating: number): boolean {
    return rating % 1 >= 0.5;
  }
}