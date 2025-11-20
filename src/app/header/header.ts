import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TopIITsComponent } from '../top-iits/top-iits';
import { TopNITsComponent } from '../top-nit/top-nit';
import { ComputerScienceComponent } from '../computer-science/computer-science';
import { TopMBBSComponent } from '../top-mbbs/top-mbbs';
import { PharmacyComponent } from '../pharmacy/pharmacy';
import { NursingComponent } from '../nursing/nursing';
import { StudyUSAComponent } from '../study-usa/study-usa';
import { StudyUKComponent } from '../study-uk/study-uk';
import { StudyCanadaComponent } from '../study-canada/study-canada';
import { CollegeCounsellingComponent } from '../college-counselling/college-counselling';
import { StudyAbroadHelpComponent } from '../study-abroad-help/study-abroad-help';
import { CareerGuidanceComponent } from '../career-guidance/career-guidance';
import { TopMBACollegeComponent } from '../top-mba-college/top-mba-college';
import { MBAMarketingComponent } from '../mba-marketing/mba-marketing';
import { MbaFinanceComponent } from '../mba-finance/mba-finance';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    // TopIITsComponent,
    // TopNITsComponent,
    // ComputerScienceComponent,
    // TopMBBSComponent,
    // PharmacyComponent,
    // NursingComponent,
    // StudyUSAComponent,
    // StudyUKComponent,
    // StudyCanadaComponent,
    // CollegeCounsellingComponent,
    // StudyAbroadHelpComponent,
    // CareerGuidanceComponent,
    // TopMBACollegeComponent,
    // MBAMarketingComponent,
    // MbaFinanceComponent,
  
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  isMenuOpen = false;
  activeDropdown: number | null = null;
  isExploreOpen = false;

  // Modal visibility flags
  // showTopIITs = false;
  // showTopNITs = false;
  // showComputerScience = false;
  // showTopMBBS = false;
  // showPharmacy = false;
  // showNursing = false;
  // showStudyUSA = false;
  // showStudyUK = false;
  // showStudyCanada = false;
  // showCareerGuidance = false;
  // showCollegeCounselling = false;
  // showStudyAbroadHelp = false;
  // showTopMBACollege = false;
  // showMBAMarketing = false; 
  // showMBAFinance = false;

  // Explore menu items
  exploreItems = [
    {
      section: 'POPULAR COURSES',
      items: [
        { icon: '🎓', label: 'Engineering', link: '#engineering', badge: '' },
        { icon: '💼', label: 'Management', link: '#management', badge: 'Hot' },
        { icon: '⚕️', label: 'Medical', link: '#medical', badge: '' },
        { icon: '💻', label: 'Computer Science', link: '#cs', badge: 'New' }
      ]
    },
    {
      section: 'STUDY OPTIONS',
      items: [
        { icon: '🌍', label: 'Study Abroad', link: '#abroad', badge: '' },
        { icon: '📚', label: 'Distance Learning', link: '#distance', badge: '' },
        { icon: '🎯', label: 'Online Courses', link: '#online', badge: 'Popular' },
        { icon: '🏫', label: 'Part-Time Courses', link: '#parttime', badge: '' }
      ]
    },
    {
      section: 'RESOURCES',
      items: [
        { icon: '📖', label: 'Exam Preparation', link: '#exams', badge: '' },
        { icon: '💰', label: 'Scholarships', link: '#scholarships', badge: '' },
        { icon: '🎓', label: 'Career Guidance', link: '#career', badge: '' },
        { icon: '📝', label: 'Admission Help', link: '#admission', badge: '' }
      ]
    }
  ];

  constructor(public router: Router) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    
    // Toggle body scroll lock on mobile
    if (window.innerWidth <= 900) {
      if (this.isMenuOpen) {
        document.body.classList.add('menu-open');
      } else {
        document.body.classList.remove('menu-open');
      }
    }
    
    if (!this.isMenuOpen) {
      this.activeDropdown = null;
      this.isExploreOpen = false;
    }
  }

  toggleDropdown(event: Event, index: number): void {
    if (window.innerWidth <= 900) {
      event.preventDefault();
      this.activeDropdown = this.activeDropdown === index ? null : index;
      this.isExploreOpen = false; // Close explore when opening other dropdowns
    }
  }

  toggleExplore(event: Event): void {
    event.preventDefault();
    if (window.innerWidth <= 900) {
      this.isExploreOpen = !this.isExploreOpen;
      this.activeDropdown = null; // Close other dropdowns when opening explore
    }
  }

  handleExploreClick(event: Event, link: string): void {
    // Handle routing or navigation for explore items
    if (link.startsWith('#')) {
      event.preventDefault();
      console.log('Navigate to:', link);
      
      // Close menu on mobile after click
      if (window.innerWidth <= 900) {
        this.isExploreOpen = false;
        this.isMenuOpen = false;
        document.body.classList.remove('menu-open');
      }
    }
  }

  getBadgeColor(badge: string): string {
    const colors: { [key: string]: string } = {
      'Hot': '#ff6b6b',
      'New': '#00d9ff',
      'Popular': '#00b894'
    };
    return colors[badge] || '#00b894';
  }

  // -------------------- Modal Open/Close Functions --------------------

  // openTopIITs(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showTopIITs = true; 
  // }
  // closeTopIITs(): void { 
  //   this.showTopIITs = false; 
  // }

  // openTopNITs(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showTopNITs = true; 
  // }
  // closeTopNITs(): void { 
  //   this.showTopNITs = false; 
  // }

  // openComputerScience(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showComputerScience = true; 
  // }
  // closeComputerScience(): void { 
  //   this.showComputerScience = false; 
  // }

  // openTopMBBS(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showTopMBBS = true; 
  // }
  // closeTopMBBS(): void { 
  //   this.showTopMBBS = false; 
  // }

  // openPharmacy(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showPharmacy = true; 
  // }
  // closePharmacy(): void { 
  //   this.showPharmacy = false; 
  // }

  // openNursing(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showNursing = true; 
  // }
  // closeNursing(): void { 
  //   this.showNursing = false; 
  // }

  // openStudyUSA(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showStudyUSA = true; 
  // }
  // closeStudyUSA(): void { 
  //   this.showStudyUSA = false; 
  // }

  // openStudyUK(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showStudyUK = true; 
  // }
  // closeStudyUK(): void { 
  //   this.showStudyUK = false; 
  // }

  // openStudyCanada(event: Event): void { 
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showStudyCanada = true; 
  // }
  // closeStudyCanada(): void { 
  //   this.showStudyCanada = false; 
  // }

  // openCareerGuidance(event: Event): void {
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showCareerGuidance = true;
  // }
  // closeCareerGuidance(): void {
  //   this.showCareerGuidance = false;
  // }

  // openCollegeCounselling(event: Event): void {
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showCollegeCounselling = true;
  // }
  // closeCollegeCounselling(): void {
  //   this.showCollegeCounselling = false;
  // }

  // openStudyAbroadHelp(event: Event): void {
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showStudyAbroadHelp = true;
  // }
  // closeStudyAbroadHelp(): void {
  //   this.showStudyAbroadHelp = false;
  // }

  // openTopMBACollege(event: Event): void {
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showTopMBACollege = true;
  // }
  // closeTopMBACollege(): void {
  //   this.showTopMBACollege = false;
  // }

  // openMBAMarketing(event: Event): void {
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showMBAMarketing = true;
  // }
  // closeMBAMarketing(): void {
  //   this.showMBAMarketing = false;
  // }

  // openMBAFinance(event: Event): void {
  //   event.preventDefault();
  //   this.closeMenuOnMobile();
  //   this.showMBAFinance = true;
  // }
  // closeMBAFinance(): void {
  //   this.showMBAFinance = false;
  // }

  // Helper function to close menu on mobile when modal opens
  private closeMenuOnMobile(): void {
    if (window.innerWidth <= 900) {
      this.isMenuOpen = false;
      this.activeDropdown = null;
      this.isExploreOpen = false;
      document.body.classList.remove('menu-open');
    }
  }
}