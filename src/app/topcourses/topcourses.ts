import { Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Course {
  name: string;
  route: string;
}

@Component({
  selector: 'app-topcourses',
  imports: [CommonModule],
  templateUrl: './topcourses.html',
  styleUrl: './topcourses.css',
  standalone: true
})
export class Topcourses implements OnInit {
  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // 👈 scroll to top on load
  }
  courses: Course[] = [
    { name: 'BE/B.Tech', route: '/courses/be-btech' },
    { name: 'BA', route: '/courses/ba' },
    { name: 'B.Sc', route: '/courses/bsc' },
    { name: 'MBA/PGDM', route: '/courses/mba-pgdm' },
    { name: 'M.Sc', route: '/courses/msc' },
    { name: 'ME/M.Tech', route: '/courses/me-mtech' },
    { name: 'MA', route: '/courses/ma' },
    { name: 'Polytechnic', route: '/courses/polytechnic' },
    { name: 'BE/B.Tech Lateral', route: '/courses/be-btech-lateral' },
    { name: 'M.Phil/Ph.D in Science', route: '/courses/mphil-phd-science' },
    { name: 'B.Com', route: '/courses/bcom' },
    { name: 'MD', route: '/courses/md' },
    { name: 'BBA/BMS', route: '/courses/bba-bms' },
    { name: 'M.Phil/Ph.D in Arts', route: '/courses/mphil-phd-arts' },
    { name: 'M.Phil/Ph.D in Engineering', route: '/courses/mphil-phd-engineering' }
  ];

  constructor(private router: Router) {}

  navigateToCourse(route: string): void {
    this.router.navigate([route]);
  }
}
