import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface SuccessStory {
  id: number;
  name: string;
  image: string;
  university: string;
  country: string;
  program: string;
  year: string;
  testimonial: string;
  achievement: string;
}

@Component({
  selector: 'app-success-stories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './success-stories.html',
  styleUrls: ['./success-stories.css']
})
export class SuccessStoriesComponent {
  @Output() close = new EventEmitter<void>();

  successStories: SuccessStory[] = [
    {
      id: 1,
      name: 'Priya Sharma',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      university: 'Stanford University',
      country: 'USA',
      program: 'MS in Computer Science',
      year: '2023',
      testimonial: 'EduCarrier Connect transformed my dream into reality. Their guidance throughout the application process was invaluable.',
      achievement: 'Full Scholarship'
    },
    {
      id: 2,
      name: 'Rahul Verma',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      university: 'University of Oxford',
      country: 'UK',
      program: 'MBA',
      year: '2023',
      testimonial: 'The personalized counseling helped me choose the perfect program. I couldn\'t have done it without their support.',
      achievement: 'Merit Scholarship'
    },
    {
      id: 3,
      name: 'Anjali Patel',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      university: 'University of Toronto',
      country: 'Canada',
      program: 'Masters in Data Science',
      year: '2024',
      testimonial: 'From test preparation to visa assistance, every step was handled professionally. Highly recommended!',
      achievement: 'Research Assistant Position'
    },
    {
      id: 4,
      name: 'Arjun Reddy',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      university: 'University of Melbourne',
      country: 'Australia',
      program: 'MS in Mechanical Engineering',
      year: '2024',
      testimonial: 'The team\'s expertise in university selection made all the difference. I got into my dream university!',
      achievement: 'Dean\'s List'
    },
    {
      id: 5,
      name: 'Sneha Gupta',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      university: 'MIT',
      country: 'USA',
      program: 'PhD in Artificial Intelligence',
      year: '2023',
      testimonial: 'Their guidance on research proposals and SOP writing was exceptional. Forever grateful!',
      achievement: 'Full Research Fellowship'
    },
    {
      id: 6,
      name: 'Vikram Singh',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      university: 'Imperial College London',
      country: 'UK',
      program: 'MS in Finance',
      year: '2024',
      testimonial: 'The mock interviews and test preparation courses gave me the confidence I needed to succeed.',
      achievement: 'Graduate Teaching Assistant'
    }
  ];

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
}