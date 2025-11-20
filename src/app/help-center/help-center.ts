import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-help-center',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './help-center.html',
  styleUrls: ['./help-center.css']
})
export class HelpCenterComponent {
  @Output() close = new EventEmitter<void>();

  searchQuery = '';
  selectedCategory: string | null = null;
  expandedFaq: number | null = null;
  filteredFaqs: any[] = [];

  quickLinks = [
    {
      icon: '🎓',
      title: 'Getting Started',
      description: 'New to EduCarrier? Start here',
      category: 'getting-started'
    },
    {
      icon: '📝',
      title: 'Application Process',
      description: 'Learn about applications',
      category: 'application'
    },
    {
      icon: '💰',
      title: 'Payment & Fees',
      description: 'Payment related queries',
      category: 'payment'
    },
    {
      icon: '📄',
      title: 'Visa Information',
      description: 'Visa requirements & process',
      category: 'visa'
    }
  ];

  categories = [
    { id: 'all', name: 'All Topics', icon: 'fas fa-th' },
    { id: 'getting-started', name: 'Getting Started', icon: 'fas fa-rocket' },
    { id: 'application', name: 'Applications', icon: 'fas fa-file-alt' },
    { id: 'payment', name: 'Payments', icon: 'fas fa-credit-card' },
    { id: 'visa', name: 'Visa', icon: 'fas fa-passport' },
    { id: 'technical', name: 'Technical', icon: 'fas fa-cog' }
  ];

  faqs = [
    // Getting Started
    {
      category: 'getting-started',
      question: 'How do I create an account?',
      answer: 'To create an account, click on the "Sign Up" button at the top right corner of the homepage. Fill in your details including name, email, and password. You\'ll receive a verification email to activate your account.'
    },
    {
      category: 'getting-started',
      question: 'What services does EduCarrier Connect provide?',
      answer: 'We provide comprehensive services including career counseling, university selection, test preparation (IELTS, TOEFL, GRE, GMAT), visa assistance, scholarship guidance, and application support for studying abroad.'
    },
    {
      category: 'getting-started',
      question: 'Is there a mobile app available?',
      answer: 'Yes! Our mobile app is available on both iOS and Android. You can download it from the App Store or Google Play Store to access all our services on the go.'
    },

    // Application
    {
      category: 'application',
      question: 'How long does the application process take?',
      answer: 'The application process typically takes 2-4 weeks, depending on the university and program. We recommend starting at least 6 months before your intended start date to ensure ample time for visa processing.'
    },
    {
      category: 'application',
      question: 'What documents do I need for university applications?',
      answer: 'Common documents include: academic transcripts, standardized test scores (IELTS/TOEFL/GRE/GMAT), letters of recommendation, statement of purpose, passport copy, and proof of financial support. Specific requirements vary by university.'
    },
    {
      category: 'application',
      question: 'Can I apply to multiple universities?',
      answer: 'Yes! We encourage applying to multiple universities to increase your chances of admission. Our counselors can help you select a mix of reach, target, and safety schools based on your profile.'
    },
    {
      category: 'application',
      question: 'How do I track my application status?',
      answer: 'You can track all your applications through your dashboard. We provide real-time updates and notifications at each stage of the application process.'
    },

    // Payment
    {
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept credit cards (Visa, MasterCard, American Express), debit cards, bank transfers, UPI, and popular digital wallets. All payments are processed securely through encrypted channels.'
    },
    {
      category: 'payment',
      question: 'Are there any installment options available?',
      answer: 'Yes! We offer flexible payment plans with installment options for our services. Contact our support team to discuss a payment plan that works for you.'
    },
    {
      category: 'payment',
      question: 'What is your refund policy?',
      answer: 'We offer a full refund within 7 days of service purchase if no work has been initiated. Partial refunds may be available depending on the stage of service delivery. Please refer to our Terms & Conditions for detailed policy.'
    },

    // Visa
    {
      category: 'visa',
      question: 'Do you provide visa assistance?',
      answer: 'Yes! We provide complete visa assistance including document preparation, application form filling, interview preparation, and guidance throughout the visa process for all major study destinations.'
    },
    {
      category: 'visa',
      question: 'How long does visa processing take?',
      answer: 'Visa processing times vary by country: USA (2-8 weeks), UK (3 weeks), Canada (4-8 weeks), Australia (4-6 weeks). We recommend applying as soon as you receive your university admission.'
    },
    {
      category: 'visa',
      question: 'What if my visa gets rejected?',
      answer: 'In case of rejection, our experts will analyze the reasons and help you reapply. We provide guidance on addressing the concerns raised and strengthening your application for the next attempt.'
    },

    // Technical
    {
      category: 'technical',
      question: 'I forgot my password. How do I reset it?',
      answer: 'Click on "Forgot Password" on the login page. Enter your registered email address, and you\'ll receive a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
      category: 'technical',
      question: 'How do I update my profile information?',
      answer: 'Log in to your account, go to "My Profile" or "Settings", and click on "Edit Profile". You can update your personal information, contact details, and preferences. Remember to save changes.'
    },
    {
      category: 'technical',
      question: 'The website is not loading properly. What should I do?',
      answer: 'Try clearing your browser cache and cookies, then refresh the page. If the issue persists, try using a different browser or device. Contact our technical support if you continue to experience problems.'
    }
  ];

  resources = [
    {
      icon: 'fas fa-book',
      title: 'User Guide',
      description: 'Complete guide to using our platform'
    },
    {
      icon: 'fas fa-video',
      title: 'Video Tutorials',
      description: 'Watch step-by-step video guides'
    },
    {
      icon: 'fas fa-file-download',
      title: 'Downloadable Resources',
      description: 'Checklists, templates, and guides'
    },
    {
      icon: 'fas fa-graduation-cap',
      title: 'Webinars',
      description: 'Join our educational webinars'
    }
  ];

  // constructor() {
  //   this.filteredFaqs = [...this.faqs];
  // }

   constructor(private router: Router) {
    this.filteredFaqs = [...this.faqs];
    } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId === 'all' ? null : categoryId;
    this.expandedFaq = null;
    this.filterFaqs();
  }

  onSearch(): void {
    this.expandedFaq = null;
    this.filterFaqs();
  }

  filterFaqs(): void {
    let filtered = [...this.faqs];

    // Filter by category
    if (this.selectedCategory) {
      filtered = filtered.filter(faq => faq.category === this.selectedCategory);
    }

    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(faq => 
        faq.question.toLowerCase().includes(query) || 
        faq.answer.toLowerCase().includes(query)
      );
    }

    this.filteredFaqs = filtered;
  }

  toggleFaq(index: number): void {
    this.expandedFaq = this.expandedFaq === index ? null : index;
  }

  getCategoryName(categoryId: string): string {
    const category = this.categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'FAQs';
  }

  startLiveChat(): void {
    console.log('Starting live chat...');
    alert('Live chat feature coming soon! Please email us at support@educarrier.com');
  }

  openEmailSupport(): void {
    window.location.href = 'mailto:support@educarrier.com?subject=Support Request';
  }

  callSupport(): void {
    window.location.href = 'tel:+15551234567';
  }
}