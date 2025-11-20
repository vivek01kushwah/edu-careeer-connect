import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface BlogArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  authorImage: string;
  date: string;
  readTime: string;
  tags: string[];
}

@Component({
  selector: 'app-blog-articles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog-articles.html',
  styleUrls: ['./blog-articles.css']
})
export class BlogArticlesComponent {
  @Output() close = new EventEmitter<void>();

  selectedCategory: string = 'All';
  
  categories: string[] = [
    'All',
    'Study Abroad',
    'Test Preparation',
    'Visa & Immigration',
    'Career Guidance',
    'University Life',
    'Scholarships'
  ];

  articles: BlogArticle[] = [
    {
      id: 1,
      title: 'Top 10 Universities in USA for International Students 2024',
      excerpt: 'Discover the best universities in the United States that offer exceptional programs, scholarships, and support for international students.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600',
      category: 'Study Abroad',
      author: 'Dr. Rajesh Kumar',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      date: 'Nov 1, 2024',
      readTime: '8 min read',
      tags: ['USA', 'Universities', 'Rankings']
    },
    {
      id: 2,
      title: 'IELTS vs TOEFL: Which Test Should You Take?',
      excerpt: 'A comprehensive comparison of IELTS and TOEFL exams to help you choose the right English proficiency test for your study abroad journey.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
      category: 'Test Preparation',
      author: 'Priya Sharma',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      date: 'Oct 28, 2024',
      readTime: '6 min read',
      tags: ['IELTS', 'TOEFL', 'English Tests']
    },
    {
      id: 3,
      title: 'Complete Guide to Student Visa Application Process',
      excerpt: 'Step-by-step guide to navigate the student visa application process, including required documents, interview tips, and common mistakes to avoid.',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600',
      category: 'Visa & Immigration',
      author: 'Amit Patel',
      authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      date: 'Oct 25, 2024',
      readTime: '10 min read',
      tags: ['Visa', 'Immigration', 'Documentation']
    },
    {
      id: 4,
      title: 'How to Write a Winning Statement of Purpose (SOP)',
      excerpt: 'Learn the art of crafting a compelling SOP that showcases your goals, experiences, and passion to university admissions committees.',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600',
      category: 'Career Guidance',
      author: 'Dr. Meera Singh',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      date: 'Oct 22, 2024',
      readTime: '7 min read',
      tags: ['SOP', 'Applications', 'Writing']
    },
    {
      id: 5,
      title: 'Scholarships for Indian Students: Complete Guide 2024',
      excerpt: 'Explore the best scholarship opportunities available for Indian students planning to study abroad, including eligibility and application tips.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600',
      category: 'Scholarships',
      author: 'Vikram Reddy',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      date: 'Oct 20, 2024',
      readTime: '9 min read',
      tags: ['Scholarships', 'Financial Aid', 'Funding']
    },
    {
      id: 6,
      title: 'Living in Canada: A Student\'s Guide to Campus Life',
      excerpt: 'Everything you need to know about student life in Canada, from accommodation and budgeting to cultural adaptation and networking.',
      image: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=600',
      category: 'University Life',
      author: 'Sarah Johnson',
      authorImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100',
      date: 'Oct 18, 2024',
      readTime: '8 min read',
      tags: ['Canada', 'Student Life', 'Culture']
    },
    {
      id: 7,
      title: 'GRE Preparation: Strategies for a 320+ Score',
      excerpt: 'Proven strategies and study techniques to help you achieve a high GRE score and strengthen your graduate school applications.',
      image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600',
      category: 'Test Preparation',
      author: 'Ananya Gupta',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      date: 'Oct 15, 2024',
      readTime: '12 min read',
      tags: ['GRE', 'Test Prep', 'Graduate School']
    },
    {
      id: 8,
      title: 'UK vs Australia: Which is Better for Indian Students?',
      excerpt: 'Compare studying in the UK versus Australia, including costs, job opportunities, post-study work visas, and quality of education.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600',
      category: 'Study Abroad',
      author: 'Rohan Mehta',
      authorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
      date: 'Oct 12, 2024',
      readTime: '11 min read',
      tags: ['UK', 'Australia', 'Comparison']
    },
    {
      id: 9,
      title: 'Part-Time Jobs for International Students: Complete Guide',
      excerpt: 'Discover the best part-time job opportunities, work regulations, and tips for balancing work and studies as an international student.',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600',
      category: 'Career Guidance',
      author: 'Kiran Kumar',
      authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      date: 'Oct 10, 2024',
      readTime: '7 min read',
      tags: ['Jobs', 'Work Permit', 'Income']
    }
  ];

  get filteredArticles(): BlogArticle[] {
    if (this.selectedCategory === 'All') {
      return this.articles;
    }
    return this.articles.filter(article => article.category === this.selectedCategory);
  }

   constructor(private router: Router) { } // ✅ Inject Router

  onClose(): void {
    window.history.back();
    // to home
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  onArticleClick(articleId: number): void {
    console.log('Article clicked:', articleId);
    // Add your navigation logic here
  }
}