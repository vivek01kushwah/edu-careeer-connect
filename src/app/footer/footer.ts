import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

// Import components
// import { ScholarshipsComponent } from '../scholarships/scholarships';
// import { AboutUsComponent } from '../about-us/about-us';
// import { ContactComponent } from '../contact-us/contact-us';
// import { CareersComponent } from '../careers/careers';
// import { OurTeamComponent } from '../our-team/our-team';
// import { UniversitySelectionComponent } from '../university-selection/university-selection';
// import { CareerCounsellingComponent } from '../career-counselling/career-counselling';
// import { TestPreparationComponent } from '../test-preparation/test-preparation';
// import { HelpCenterComponent } from '../help-center/help-center';
// import { SuccessStoriesComponent } from '../success-stories/success-stories';
// import { BlogArticlesComponent } from '../blog-articles/blog-articles';
// import { VisaAssistanceComponent } from '../visa-assistance/visa-assistance';
// import { SatTestComponent } from '../sat-test/sat-test';
// import { ActTestComponent } from '../act-test/act-test';
// import { PteTestComponent } from '../pte-test/pte-test';
// import { DEnglishComponent } from '../d-english/d-english';
// import { IeltsExamsComponent } from '../ielts-exams/ielts-exams';
// import { ToeflExamsComponent } from '../toefl-exams/toefl-exams';
// import { GreExamsComponent } from '../gre-exams/gre-exams';
// import { GmatExamsComponent } from '../gmat-exams/gmat-exams';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    // ScholarshipsComponent,
    // AboutUsComponent,
    // ContactComponent,
    // CareersComponent,
    // OurTeamComponent,
    // UniversitySelectionComponent,
    // // CareerCounsellingComponent,
    // TestPreparationComponent,
    // HelpCenterComponent,
    // SuccessStoriesComponent,
    // BlogArticlesComponent,
    // VisaAssistanceComponent,
    // SatTestComponent,
    // ActTestComponent,
    // PteTestComponent,
    // DEnglishComponent,
    // IeltsExamsComponent,
    // ToeflExamsComponent,
    // GreExamsComponent,
    // GmatExamsComponent
  ],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class Footer {
  currentYear: number = new Date().getFullYear();

  // Modal visibility flags
  // showScholarships = false;
  // showAboutUs = false;
  // showContactUs = false;
  // showCareers = false;
  // showOurTeam = false;
  // showUniversitySelection = false;
  // // showCareerCounselling = false;
  // showTestPreparation = false;
  // showHelpCenter = false;
  // showSuccessStories = false;
  // showBlogArticles = false;
  // showVisaAssistance = false;
  // showSatTest = false;
  // showActTest = false;
  // showPteTest = false;
  // showDEnglish = false;
  // showIeltsExams = false;
  // showToeflExams = false;
  // showGreExams = false;
  // showGmatExams = false;

  constructor() { }

  ngOnInit(): void {
  }

  onSocialClick(platform: string): void {
    console.log(`Navigating to ${platform}`);
    // Add your navigation logic here
  }

  // -------------------- Modal Open/Close Functions --------------------

  // openScholarships(event: Event): void {
  //   event.preventDefault();
  //   this.showScholarships = true;
  // }

  // closeScholarships(): void {
  //   this.showScholarships = false;
  // }

  // openAboutUs(event: Event): void {
  //   event.preventDefault();
  //   this.showAboutUs = true;
  // }

  // closeAboutUs(): void {
  //   this.showAboutUs = false;
  // }

  // openContactUs(event: Event): void {
  //   event.preventDefault();
  //   this.showContactUs = true;
  // }

  // closeContactUs(): void {
  //   this.showContactUs = false;
  // }

  // openCareers(event: Event): void {
  //   event.preventDefault();
  //   this.showCareers = true;
  // }

  // closeCareers(): void {
  //   this.showCareers = false;
  // }

  // openOurTeam(event: Event): void {
  //   event.preventDefault();
  //   this.showOurTeam = true;
  // }

  // closeOurTeam(): void {
  //   this.showOurTeam = false;
  // }

  // openUniversitySelection(event: Event): void {
  //   event.preventDefault();
  //   this.showUniversitySelection = true;
  // }

  // closeUniversitySelection(): void {
  //   this.showUniversitySelection = false;
  // }

  // // openCareerCounselling(event: Event): void {
  // //   event.preventDefault();
  // //   this.showCareerCounselling = true;
  // // }

  // // closeCareerCounselling(): void {
  // //   this.showCareerCounselling = false;
  // // }

  // openTestPreparation(event: Event): void {
  //   event.preventDefault();
  //   this.showTestPreparation = true;
  // }

  // closeTestPreparation(): void {
  //   this.showTestPreparation = false;
  // }

  // openHelpCenter(event: Event): void {
  //   event.preventDefault();
  //   this.showHelpCenter = true;
  // }

  // closeHelpCenter(): void {
  //   this.showHelpCenter = false;
  // }

  // openSuccessStories(event: Event): void {
  //   event.preventDefault();
  //   this.showSuccessStories = true;
  // }

  // closeSuccessStories(): void {
  //   this.showSuccessStories = false;
  // }

  // openBlogArticles(event: Event): void {
  //   event.preventDefault();
  //   this.showBlogArticles = true;
  // }

  // closeBlogArticles(): void {
  //   this.showBlogArticles = false;
  // }

  // openVisaAssistance(event: Event): void {
  //   event.preventDefault();
  //   this.showVisaAssistance = true;
  // }

  // closeVisaAssistance(): void {
  //   this.showVisaAssistance = false;
  // }
  // openSatTest(event: Event): void {
  //   event.preventDefault();
  //   this.showSatTest = true;
  // }

  // closeSatTest(): void {
  //   this.showSatTest = false;
  // }
  // openActTest(event: Event): void {
  //   event.preventDefault();
  //   this.showActTest = true;
  // }

  // closeActTest(): void {
  //   this.showActTest = false;
  // }
  // openPteTest(event: Event): void {
  //   event.preventDefault();
  //   this.showPteTest = true;
  // }

  // closePteTest(): void {
  //   this.showPteTest = false;
  // }
  // openDEnglish(event: Event): void {
  //   event.preventDefault();
  //   this.showDEnglish = true;
  // }

  // closeDEnglish(): void {
  //   this.showDEnglish = false;
  // }
  // openIeltsExams(event: Event): void {
  //   event.preventDefault();
  //   this.showIeltsExams = true;
  // }

  // closeIeltsExams(): void {
  //   this.showIeltsExams = false;
  // }
  // openToeflExams(event: Event): void {
  //   event.preventDefault();
  //   this.showToeflExams = true;
  // }

  // closeToeflExams(): void {
  //   this.showToeflExams = false;
  // }
  // openGreExams(event: Event): void {
  //   event.preventDefault();
  //   this.showGreExams = true;
  // }

  // closeGreExams(): void {
  //   this.showGreExams = false;
  // }
  // openGmatExams(event: Event): void {
  //   event.preventDefault();
  //   this.showGmatExams = true;
  // }

  // closeGmatExams(): void {
  //   this.showGmatExams = false;
  // }
}