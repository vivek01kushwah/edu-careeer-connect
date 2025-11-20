import { Routes } from '@angular/router';
import { Topcourses } from './topcourses/topcourses';
import { Topcoursedetail } from './topcoursedetail/topcoursedetail';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { TermsConditionsComponent } from './terms-conditions/terms-conditions';
import { TopCollegesComponent } from './top-colleges/top-colleges';
import { Home } from './home/home';
import { EntranceExamsComponent } from './entrance-exams/entrance-exams';
import { CollegeCompareComponent } from './college-compare/college-compare';
import { TopMBACollegeComponent } from './top-mba-college/top-mba-college';
import { MBAMarketingComponent } from './mba-marketing/mba-marketing';
import { MbaFinanceComponent } from './mba-finance/mba-finance';
import { TopIITsComponent } from './top-iits/top-iits';
import { TopNITsComponent } from './top-nit/top-nit';
import { ComputerScienceComponent } from './computer-science/computer-science';
import { TopMBBSComponent } from './top-mbbs/top-mbbs';
import { PharmacyComponent } from './pharmacy/pharmacy';
import { NursingComponent } from './nursing/nursing';
import { StudyUSAComponent } from './study-usa/study-usa';
import { StudyUKComponent } from './study-uk/study-uk';
import { StudyCanadaComponent } from './study-canada/study-canada';
import { CareerGuidanceComponent } from './career-guidance/career-guidance';
import { CollegeCounsellingComponent } from './college-counselling/college-counselling';
import { StudyAbroadHelpComponent } from './study-abroad-help/study-abroad-help';
import { CareerCounsellingComponent } from './career-counselling/career-counselling';
import { UniversitySelectionComponent } from './university-selection/university-selection';
import { TestPreparationComponent } from './test-preparation/test-preparation';
import { VisaAssistanceComponent } from './visa-assistance/visa-assistance';
import { IeltsExamsComponent } from './ielts-exams/ielts-exams';
import { ToeflExamsComponent } from './toefl-exams/toefl-exams';
import { GreExamsComponent } from './gre-exams/gre-exams';
import { GmatExamsComponent } from './gmat-exams/gmat-exams';
import { BlogArticlesComponent } from './blog-articles/blog-articles';
import { SuccessStoriesComponent } from './success-stories/success-stories';
import { ScholarshipsComponent } from './scholarships/scholarships';
import { HelpCenterComponent } from './help-center/help-center';
import { AboutUsComponent } from './about-us/about-us';
import { OurTeamComponent } from './our-team/our-team';
import { ContactComponent } from './contact-us/contact-us';
import { CareersComponent } from './careers/careers';
import { SatTestComponent } from './sat-test/sat-test';
import { ActTestComponent } from './act-test/act-test';
import { PteTestComponent } from './pte-test/pte-test';
import { DEnglishComponent } from './d-english/d-english';


export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { 
        path: '', 
        component: Home
      },
      {
        path: 'courses/:id',
        component: Topcoursedetail
      },
      { 
        path: 'terms-conditions', 
        component: TermsConditionsComponent
      },
      { 
        path: 'top-colleges', 
        loadComponent: () => import('./top-colleges/top-colleges')
          .then(m => m.TopCollegesComponent)
      },
      { 
        path: 'entrance-exams', 
        component: EntranceExamsComponent
      },
      { 
        path: 'college-compare', 
        component: CollegeCompareComponent
      },
      {
        path: 'top-mba-college', 
        component: TopMBACollegeComponent
      },
      {
        path: 'mba-marketing', 
        component: MBAMarketingComponent
      },
      {
        path: "mba-finance", 
        component: MbaFinanceComponent 
      },
      {
        path: "top-iits", 
        component: TopIITsComponent 
      },
      {
        path: "top-nit", 
        component: TopNITsComponent 
      },
      {
        path: "computer-science", 
        component: ComputerScienceComponent 
      },
      {
        path: "top-mbbs", 
        component: TopMBBSComponent 
      },
      {
        path: "pharmacy", 
        component: PharmacyComponent 
      },
      {
        path: "nursing", 
        component: NursingComponent 
      },
      {
        path: "study-usa", 
        component: StudyUSAComponent 
      },
      {
        path: "study-uk", 
        component: StudyUKComponent 
      },
      {
        path: "study-canada", 
        component: StudyCanadaComponent 
      },
      {
        path: "career-guidance", 
        component: CareerGuidanceComponent 
      },
      {
        path: "college-counselling", 
        component: CollegeCounsellingComponent 
      },
      {
        path: "study-abroad-help", 
        component: StudyAbroadHelpComponent 
      },
      {
        path: "career-counselling", 
        component: CareerCounsellingComponent
      },
      {
        path: "university-selection", 
        component: UniversitySelectionComponent
      },
      {
        path: "test-preparation", 
        component: TestPreparationComponent
      },
      {
        path: "visa-assistance", 
        component: VisaAssistanceComponent
      },
      {
        path: "ielts-exams", 
        component: IeltsExamsComponent
      },
      {
        path: "toefl-exams", 
        component: ToeflExamsComponent
      },
      {
        path: "gre-exams", 
        component: GreExamsComponent
      },
      {
        path: "gmat-exams", 
        component: GmatExamsComponent
      },
      {
        path: "blog-articles",
        component: BlogArticlesComponent
      },
      {
        path: "success-stories", 
        component: SuccessStoriesComponent
      },
      {
        path: "scholarships", 
        component: ScholarshipsComponent
      },
      {
        path: "help-center",
        component: HelpCenterComponent
      },
      {
        path: "about-us",
        component: AboutUsComponent
      },
      {
        path: "our-team",
        component: OurTeamComponent
      },
      {
        path: "contact-us",
        component: ContactComponent
      },
      {
        path: "careers",
        component: CareersComponent
      },
      {
        path: "sat-test",
        component: SatTestComponent
      },
      {
        path: "pte-test",
        component: PteTestComponent
      },
      {
        path: "d-english",
        component: DEnglishComponent
      },
      {
        path: "act-test", 
        component: ActTestComponent
      },
      // ✅ LOGIN & SIGNUP AS POPUP ROUTES (like our-team)
      {
        path: 'login',
        component: LoginComponent
      },
      {
        path: 'signup',
        component: SignupComponent
      }
    ]
  },
  // Keep AuthLayout for backward compatibility if needed
  {
    path: 'auth',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        component: LoginComponent
      },
      {
        path: 'signup',
        component: SignupComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];