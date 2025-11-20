import { Component, OnDestroy, AfterViewInit, Renderer2, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import Typed from 'typed.js';
import { Topcourses } from '../topcourses/topcourses';
import { of } from 'rxjs';

interface College {
  name: string;
  location: string;
  rank: string;
  type: 'college';
}

interface Course {
  name: string;
  description: string;
  colleges: number;
  type: 'course';
}

interface Exam {
  name: string;
  fullName: string;
  date: string;
  type: 'exam';
}

type SearchResult = College | Course | Exam;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, Topcourses],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements AfterViewInit, OnDestroy {
  private typed: Typed | undefined;
  showAdditionalCards = false;
  expandedCards: Set<number> = new Set();

  // Search functionality
  searchQuery: string = '';
  searchResults: SearchResult[] = [];
  showSearchResults: boolean = false;
  isSearching: boolean = false;

  // Pagination properties
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 1;

  // Courses data
  courses: Course[] = [
    { name: 'BE/B.Tech', description: 'Bachelor of Engineering/Technology', colleges: 6343, type: 'course' },
    { name: 'MBA/PGDM', description: 'Master of Business Administration', colleges: 7964, type: 'course' },
    { name: 'MBBS', description: 'Bachelor of Medicine and Bachelor of Surgery', colleges: 2480, type: 'course' },
    { name: 'B.Sc', description: 'Bachelor of Science', colleges: 8234, type: 'course' },
    { name: 'BA', description: 'Bachelor of Arts', colleges: 5709, type: 'course' },
    { name: 'B.Com', description: 'Bachelor of Commerce', colleges: 5052, type: 'course' },
    { name: 'BCA', description: 'Bachelor of Computer Applications', colleges: 3452, type: 'course' },
    { name: 'ME/M.Tech', description: 'Master of Engineering/Technology', colleges: 1229, type: 'course' },
    { name: 'BBA/BMS', description: 'Bachelor of Business Administration', colleges: 2456, type: 'course' }
  ];

  // Exams data
  exams: Exam[] = [
    { name: 'CUET', fullName: 'Common University Entrance Test', date: 'May 13, 2025', type: 'exam' },
    { name: 'NEET', fullName: 'National Eligibility cum Entrance Test', date: 'May 04, 2025', type: 'exam' },
    { name: 'JEE Main', fullName: 'Joint Entrance Examination Main', date: 'January 22, 2026', type: 'exam' },
    { name: 'JEE Advanced', fullName: 'Joint Entrance Examination Advanced', date: 'May 26, 2026', type: 'exam' },
    { name: 'CAT', fullName: 'Common Admission Test', date: 'November 2025', type: 'exam' },
    { name: 'GATE', fullName: 'Graduate Aptitude Test in Engineering', date: 'February 2026', type: 'exam' }
  ];

  // College data
  colleges: Record<string, College[]> = {
    "ALL": [
      { name: "IIT Bombay", location: "Mumbai, Maharashtra", rank: "#1", type: 'college' },
      { name: "IIT Delhi", location: "New Delhi", rank: "#2", type: 'college' },
      { name: "IISc Bangalore", location: "Bangalore, Karnataka", rank: "#3", type: 'college' },
      { name: "IIM Ahmedabad", location: "Ahmedabad, Gujarat", rank: "#4", type: 'college' },
      { name: "AIIMS Delhi", location: "New Delhi", rank: "#5", type: 'college' },
      { name: "IIT Madras", location: "Chennai, Tamil Nadu", rank: "#6", type: 'college' },
      { name: "IIT Kanpur", location: "Kanpur, UP", rank: "#7", type: 'college' },
      { name: "BITS Pilani", location: "Pilani, Rajasthan", rank: "#8", type: 'college' },
      { name: "JNU Delhi", location: "New Delhi", rank: "#9", type: 'college' },
      { name: "Delhi University", location: "New Delhi", rank: "#10", type: 'college' },
      { name: "IIT Kharagpur", location: "Kharagpur, West Bengal", rank: "#11", type: 'college' },
      { name: "IIT Roorkee", location: "Roorkee, Uttarakhand", rank: "#12", type: 'college' },
      { name: "IIT Guwahati", location: "Guwahati, Assam", rank: "#13", type: 'college' },
      { name: "IIT Hyderabad", location: "Hyderabad, Telangana", rank: "#14", type: 'college' },
      { name: "IIT Indore", location: "Indore, Madhya Pradesh", rank: "#15", type: 'college' },
      { name: "IIT BHU Varanasi", location: "Varanasi, UP", rank: "#16", type: 'college' },
      { name: "IIT Gandhinagar", location: "Gandhinagar, Gujarat", rank: "#17", type: 'college' },
      { name: "IIT Patna", location: "Patna, Bihar", rank: "#18", type: 'college' },
      { name: "IIT Jodhpur", location: "Jodhpur, Rajasthan", rank: "#19", type: 'college' },
      { name: "IIT Bhubaneswar", location: "Bhubaneswar, Odisha", rank: "#20", type: 'college' },
      { name: "IIT Ropar", location: "Rupnagar, Punjab", rank: "#21", type: 'college' },
      { name: "IIT Mandi", location: "Mandi, Himachal Pradesh", rank: "#22", type: 'college' },
      { name: "IIT Tirupati", location: "Tirupati, Andhra Pradesh", rank: "#23", type: 'college' },
      { name: "IIT Palakkad", location: "Palakkad, Kerala", rank: "#24", type: 'college' },
      { name: "IIT Dharwad", location: "Dharwad, Karnataka", rank: "#25", type: 'college' },
      { name: "IIM Bangalore", location: "Bangalore, Karnataka", rank: "#26", type: 'college' },
      { name: "IIM Calcutta", location: "Kolkata, West Bengal", rank: "#27", type: 'college' },
      { name: "IIM Lucknow", location: "Lucknow, UP", rank: "#28", type: 'college' },
      { name: "IIM Kozhikode", location: "Kozhikode, Kerala", rank: "#29", type: 'college' },
      { name: "IIM Indore", location: "Indore, Madhya Pradesh", rank: "#30", type: 'college' },
      { name: "AIIMS Mumbai", location: "Mumbai, Maharashtra", rank: "#31", type: 'college' },
      { name: "AIIMS Jodhpur", location: "Jodhpur, Rajasthan", rank: "#32", type: 'college' },
      { name: "AIIMS Bhubaneswar", location: "Bhubaneswar, Odisha", rank: "#33", type: 'college' },
      { name: "AIIMS Patna", location: "Patna, Bihar", rank: "#34", type: 'college' },
      { name: "AIIMS Raipur", location: "Raipur, Chhattisgarh", rank: "#35", type: 'college' },
      { name: "NIT Trichy", location: "Tiruchirappalli, Tamil Nadu", rank: "#36", type: 'college' },
      { name: "NIT Surathkal", location: "Mangalore, Karnataka", rank: "#37", type: 'college' },
      { name: "NIT Warangal", location: "Warangal, Telangana", rank: "#38", type: 'college' },
      { name: "NIT Rourkela", location: "Rourkela, Odisha", rank: "#39", type: 'college' },
      { name: "NIT Calicut", location: "Calicut, Kerala", rank: "#40", type: 'college' },
      { name: "IIIT Hyderabad", location: "Hyderabad, Telangana", rank: "#41", type: 'college' },
      { name: "IIIT Delhi", location: "New Delhi", rank: "#42", type: 'college' },
      { name: "IIIT Bangalore", location: "Bangalore, Karnataka", rank: "#43", type: 'college' },
      { name: "IIIT Allahabad", location: "Allahabad, UP", rank: "#44", type: 'college' },
      { name: "VIT Vellore", location: "Vellore, Tamil Nadu", rank: "#45", type: 'college' },
      { name: "Manipal Institute", location: "Manipal, Karnataka", rank: "#46", type: 'college' },
      { name: "Amity University", location: "Noida, UP", rank: "#47", type: 'college' },
      { name: "SRM University", location: "Chennai, Tamil Nadu", rank: "#48", type: 'college' },
      { name: "Lovely Professional University", location: "Phagwara, Punjab", rank: "#49", type: 'college' },
      { name: "Jadavpur University", location: "Kolkata, West Bengal", rank: "#50", type: 'college' }
    ],

    "BE/B.Tech": [
      { name: "IIT Bombay", location: "Mumbai, Maharashtra", rank: "#1", type: 'college' },
      { name: "IIT Delhi", location: "New Delhi", rank: "#2", type: 'college' },
      { name: "IIT Madras", location: "Chennai, Tamil Nadu", rank: "#3", type: 'college' },
      { name: "IIT Kanpur", location: "Kanpur, UP", rank: "#4", type: 'college' },
      { name: "IIT Kharagpur", location: "Kharagpur, West Bengal", rank: "#5", type: 'college' },
      { name: "IIT Roorkee", location: "Roorkee, Uttarakhand", rank: "#6", type: 'college' },
      { name: "IIT Guwahati", location: "Guwahati, Assam", rank: "#7", type: 'college' },
      { name: "IIT Hyderabad", location: "Hyderabad, Telangana", rank: "#8", type: 'college' },
      { name: "IIT Indore", location: "Indore, Madhya Pradesh", rank: "#9", type: 'college' },
      { name: "IIT BHU Varanasi", location: "Varanasi, UP", rank: "#10", type: 'college' },
      { name: "IIT Gandhinagar", location: "Gandhinagar, Gujarat", rank: "#11", type: 'college' },
      { name: "IIT Patna", location: "Patna, Bihar", rank: "#12", type: 'college' },
      { name: "IIT Jodhpur", location: "Jodhpur, Rajasthan", rank: "#13", type: 'college' },
      { name: "IIT Bhubaneswar", location: "Bhubaneswar, Odisha", rank: "#14", type: 'college' },
      { name: "IIT Ropar", location: "Rupnagar, Punjab", rank: "#15", type: 'college' },
      { name: "IIT Mandi", location: "Mandi, Himachal Pradesh", rank: "#16", type: 'college' },
      { name: "IIT Tirupati", location: "Tirupati, Andhra Pradesh", rank: "#17", type: 'college' },
      { name: "IIT Palakkad", location: "Palakkad, Kerala", rank: "#18", type: 'college' },
      { name: "IIT Dharwad", location: "Dharwad, Karnataka", rank: "#19", type: 'college' },
      { name: "BITS Pilani", location: "Pilani, Rajasthan", rank: "#20", type: 'college' },
      { name: "BITS Goa", location: "Goa", rank: "#21", type: 'college' },
      { name: "BITS Hyderabad", location: "Hyderabad, Telangana", rank: "#22", type: 'college' },
      { name: "NIT Trichy", location: "Tiruchirappalli, Tamil Nadu", rank: "#23", type: 'college' },
      { name: "NIT Surathkal", location: "Mangalore, Karnataka", rank: "#24", type: 'college' },
      { name: "NIT Warangal", location: "Warangal, Telangana", rank: "#25", type: 'college' },
      { name: "NIT Rourkela", location: "Rourkela, Odisha", rank: "#26", type: 'college' },
      { name: "NIT Calicut", location: "Calicut, Kerala", rank: "#27", type: 'college' },
      { name: "NIT Jaipur", location: "Jaipur, Rajasthan", rank: "#28", type: 'college' },
      { name: "NIT Kurukshetra", location: "Kurukshetra, Haryana", rank: "#29", type: 'college' },
      { name: "NIT Durgapur", location: "Durgapur, West Bengal", rank: "#30", type: 'college' },
      { name: "IIIT Hyderabad", location: "Hyderabad, Telangana", rank: "#31", type: 'college' },
      { name: "IIIT Delhi", location: "New Delhi", rank: "#32", type: 'college' },
      { name: "IIIT Bangalore", location: "Bangalore, Karnataka", rank: "#33", type: 'college' },
      { name: "IIIT Allahabad", location: "Allahabad, UP", rank: "#34", type: 'college' },
      { name: "VIT Vellore", location: "Vellore, Tamil Nadu", rank: "#35", type: 'college' },
      { name: "VIT Chennai", location: "Chennai, Tamil Nadu", rank: "#36", type: 'college' },
      { name: "DTU Delhi", location: "New Delhi", rank: "#37", type: 'college' },
      { name: "NSUT Delhi", location: "New Delhi", rank: "#38", type: 'college' },
      { name: "Jadavpur University", location: "Kolkata, West Bengal", rank: "#39", type: 'college' },
      { name: "Anna University", location: "Chennai, Tamil Nadu", rank: "#40", type: 'college' },
      { name: "PSG College of Technology", location: "Coimbatore, Tamil Nadu", rank: "#41", type: 'college' },
      { name: "Thapar University", location: "Patiala, Punjab", rank: "#42", type: 'college' },
      { name: "Manipal Institute of Technology", location: "Manipal, Karnataka", rank: "#43", type: 'college' },
      { name: "SRM Institute", location: "Chennai, Tamil Nadu", rank: "#44", type: 'college' },
      { name: "Amrita Vishwa Vidyapeetham", location: "Coimbatore, Tamil Nadu", rank: "#45", type: 'college' },
      { name: "PEC Chandigarh", location: "Chandigarh", rank: "#46", type: 'college' },
      { name: "BIT Mesra", location: "Ranchi, Jharkhand", rank: "#47", type: 'college' },
      { name: "COEP Pune", location: "Pune, Maharashtra", rank: "#48", type: 'college' },
      { name: "VJTI Mumbai", location: "Mumbai, Maharashtra", rank: "#49", type: 'college' },
      { name: "ICT Mumbai", location: "Mumbai, Maharashtra", rank: "#50", type: 'college' }
    ],

    "MBA/PGDM": [
      { name: "IIM Ahmedabad", location: "Ahmedabad, Gujarat", rank: "#1", type: 'college' },
      { name: "IIM Bangalore", location: "Bangalore, Karnataka", rank: "#2", type: 'college' },
      { name: "IIM Calcutta", location: "Kolkata, West Bengal", rank: "#3", type: 'college' },
      { name: "IIM Lucknow", location: "Lucknow, UP", rank: "#4", type: 'college' },
      { name: "IIM Kozhikode", location: "Kozhikode, Kerala", rank: "#5", type: 'college' },
      { name: "IIM Indore", location: "Indore, Madhya Pradesh", rank: "#6", type: 'college' },
      { name: "IIM Shillong", location: "Shillong, Meghalaya", rank: "#7", type: 'college' },
      { name: "IIM Rohtak", location: "Rohtak, Haryana", rank: "#8", type: 'college' },
      { name: "IIM Ranchi", location: "Ranchi, Jharkhand", rank: "#9", type: 'college' },
      { name: "IIM Raipur", location: "Raipur, Chhattisgarh", rank: "#10", type: 'college' },
      { name: "IIM Trichy", location: "Tiruchirappalli, Tamil Nadu", rank: "#11", type: 'college' },
      { name: "IIM Udaipur", location: "Udaipur, Rajasthan", rank: "#12", type: 'college' },
      { name: "IIM Kashipur", location: "Kashipur, Uttarakhand", rank: "#13", type: 'college' },
      { name: "IIM Nagpur", location: "Nagpur, Maharashtra", rank: "#14", type: 'college' },
      { name: "IIM Visakhapatnam", location: "Visakhapatnam, Andhra Pradesh", rank: "#15", type: 'college' },
      { name: "XLRI Jamshedpur", location: "Jamshedpur, Jharkhand", rank: "#16", type: 'college' },
      { name: "FMS Delhi", location: "New Delhi", rank: "#17", type: 'college' },
      { name: "SPJIMR Mumbai", location: "Mumbai, Maharashtra", rank: "#18", type: 'college' },
      { name: "MDI Gurgaon", location: "Gurgaon, Haryana", rank: "#19", type: 'college' },
      { name: "NITIE Mumbai", location: "Mumbai, Maharashtra", rank: "#20", type: 'college' },
      { name: "IIFT Delhi", location: "New Delhi", rank: "#21", type: 'college' },
      { name: "IIFT Kolkata", location: "Kolkata, West Bengal", rank: "#22", type: 'college' },
      { name: "IMT Ghaziabad", location: "Ghaziabad, UP", rank: "#23", type: 'college' },
      { name: "IMI Delhi", location: "New Delhi", rank: "#24", type: 'college' },
      { name: "XIMB Bhubaneswar", location: "Bhubaneswar, Odisha", rank: "#25", type: 'college' },
      { name: "Great Lakes Chennai", location: "Chennai, Tamil Nadu", rank: "#26", type: 'college' },
      { name: "ISB Hyderabad", location: "Hyderabad, Telangana", rank: "#27", type: 'college' },
      { name: "SIBM Pune", location: "Pune, Maharashtra", rank: "#28", type: 'college' },
      { name: "SCMHRD Pune", location: "Pune, Maharashtra", rank: "#29", type: 'college' },
      { name: "NMIMS Mumbai", location: "Mumbai, Maharashtra", rank: "#30", type: 'college' },
      { name: "TAPMI Manipal", location: "Manipal, Karnataka", rank: "#31", type: 'college' },
      { name: "KJ Somaiya Mumbai", location: "Mumbai, Maharashtra", rank: "#32", type: 'college' },
      { name: "FORE School Delhi", location: "New Delhi", rank: "#33", type: 'college' },
      { name: "Welingkar Mumbai", location: "Mumbai, Maharashtra", rank: "#34", type: 'college' },
      { name: "BIM Trichy", location: "Tiruchirappalli, Tamil Nadu", rank: "#35", type: 'college' }
    ],

    "MBBS": [
      { name: "AIIMS Delhi", location: "New Delhi", rank: "#1", type: 'college' },
      { name: "AIIMS Mumbai", location: "Mumbai, Maharashtra", rank: "#2", type: 'college' },
      { name: "AIIMS Jodhpur", location: "Jodhpur, Rajasthan", rank: "#3", type: 'college' },
      { name: "AIIMS Bhubaneswar", location: "Bhubaneswar, Odisha", rank: "#4", type: 'college' },
      { name: "AIIMS Patna", location: "Patna, Bihar", rank: "#5", type: 'college' },
      { name: "AIIMS Raipur", location: "Raipur, Chhattisgarh", rank: "#6", type: 'college' },
      { name: "AIIMS Rishikesh", location: "Rishikesh, Uttarakhand", rank: "#7", type: 'college' },
      { name: "AIIMS Bhopal", location: "Bhopal, Madhya Pradesh", rank: "#8", type: 'college' },
      { name: "CMC Vellore", location: "Vellore, Tamil Nadu", rank: "#9", type: 'college' },
      { name: "AFMC Pune", location: "Pune, Maharashtra", rank: "#10", type: 'college' },
      { name: "JIPMER Puducherry", location: "Puducherry", rank: "#11", type: 'college' },
      { name: "KMC Manipal", location: "Manipal, Karnataka", rank: "#12", type: 'college' },
      { name: "MAMC Delhi", location: "New Delhi", rank: "#13", type: 'college' },
      { name: "Lady Hardinge Medical College", location: "New Delhi", rank: "#14", type: 'college' },
      { name: "Grant Medical College Mumbai", location: "Mumbai, Maharashtra", rank: "#15", type: 'college' },
      { name: "King George Medical University", location: "Lucknow, UP", rank: "#16", type: 'college' },
      { name: "BHU Institute of Medical Sciences", location: "Varanasi, UP", rank: "#17", type: 'college' },
      { name: "Kasturba Medical College", location: "Manipal, Karnataka", rank: "#18", type: 'college' },
      { name: "Armed Forces Medical College", location: "Pune, Maharashtra", rank: "#19", type: 'college' },
      { name: "St. John's Medical College", location: "Bangalore, Karnataka", rank: "#20", type: 'college' },
      { name: "Madras Medical College", location: "Chennai, Tamil Nadu", rank: "#21", type: 'college' },
      { name: "Seth GS Medical College", location: "Mumbai, Maharashtra", rank: "#22", type: 'college' },
      { name: "SMS Medical College", location: "Jaipur, Rajasthan", rank: "#23", type: 'college' },
      { name: "Government Medical College Chandigarh", location: "Chandigarh", rank: "#24", type: 'college' },
      { name: "Institute of Medical Sciences BHU", location: "Varanasi, UP", rank: "#25", type: 'college' }
    ], "B.Sc": [
      { name: "St. Stephen's College", location: "New Delhi", rank: "#1", type: 'college' },
      { name: "Hindu College", location: "New Delhi", rank: "#2", type: 'college' },
      { name: "Miranda House", location: "New Delhi", rank: "#3", type: 'college' },
      { name: "Hansraj College", location: "New Delhi", rank: "#4", type: 'college' },
      { name: "Ramjas College", location: "New Delhi", rank: "#5", type: 'college' },
      { name: "Presidency College", location: "Kolkata, West Bengal", rank: "#6", type: 'college' },
      { name: "Loyola College", location: "Chennai, Tamil Nadu", rank: "#7", type: 'college' },
      { name: "St. Xavier's College Mumbai", location: "Mumbai, Maharashtra", rank: "#8", type: 'college' },
      { name: "St. Xavier's College Kolkata", location: "Kolkata, West Bengal", rank: "#9", type: 'college' },
      { name: "Christ University", location: "Bangalore, Karnataka", rank: "#10", type: 'college' },
      { name: "Fergusson College", location: "Pune, Maharashtra", rank: "#11", type: 'college' },
      { name: "Madras Christian College", location: "Chennai, Tamil Nadu", rank: "#12", type: 'college' },
      { name: "Stella Maris College", location: "Chennai, Tamil Nadu", rank: "#13", type: 'college' },
      { name: "Lady Shri Ram College", location: "New Delhi", rank: "#14", type: 'college' },
      { name: "SGTB Khalsa College", location: "New Delhi", rank: "#15", type: 'college' },
      { name: "Deen Dayal Upadhyaya College", location: "New Delhi", rank: "#16", type: 'college' },
      { name: "Kirori Mal College", location: "New Delhi", rank: "#17", type: 'college' },
      { name: "Ramakrishna Mission Vivekananda", location: "Howrah, West Bengal", rank: "#18", type: 'college' },
      { name: "Fergusson College", location: "Pune, Maharashtra", rank: "#19", type: 'college' },
      { name: "Mount Carmel College", location: "Bangalore, Karnataka", rank: "#20", type: 'college' },
      { name: "Wilson College", location: "Mumbai, Maharashtra", rank: "#21", type: 'college' },
      { name: "Jai Hind College", location: "Mumbai, Maharashtra", rank: "#22", type: 'college' },
      { name: "Mithibai College", location: "Mumbai, Maharashtra", rank: "#23", type: 'college' },
      { name: "Sophia College", location: "Mumbai, Maharashtra", rank: "#24", type: 'college' },
      { name: "Ethiraj College for Women", location: "Chennai, Tamil Nadu", rank: "#25", type: 'college' },
      { name: "Symbiosis College of Arts and Commerce", location: "Pune, Maharashtra", rank: "#26", type: 'college' },
      { name: "St. Joseph's College", location: "Bangalore, Karnataka", rank: "#27", type: 'college' },
      { name: "Gargi College", location: "New Delhi", rank: "#28", type: 'college' },
      { name: "SIES College", location: "Mumbai, Maharashtra", rank: "#29", type: 'college' },
      { name: "Maharaja Sayajirao University", location: "Vadodara, Gujarat", rank: "#30", type: 'college' },
      { name: "Banaras Hindu University", location: "Varanasi, UP", rank: "#31", type: 'college' },
      { name: "Aligarh Muslim University", location: "Aligarh, UP", rank: "#32", type: 'college' },
      { name: "University of Hyderabad", location: "Hyderabad, Telangana", rank: "#33", type: 'college' },
      { name: "Jadavpur University", location: "Kolkata, West Bengal", rank: "#34", type: 'college' },
      { name: "Panjab University", location: "Chandigarh", rank: "#35", type: 'college' },
      { name: "AMU Science Faculty", location: "Aligarh, UP", rank: "#36", type: 'college' },
      { name: "Institute of Science Mumbai", location: "Mumbai, Maharashtra", rank: "#37", type: 'college' },
      { name: "Kurukshetra University", location: "Kurukshetra, Haryana", rank: "#38", type: 'college' },
      { name: "Savitribai Phule Pune University", location: "Pune, Maharashtra", rank: "#39", type: 'college' },
      { name: "Osmania University", location: "Hyderabad, Telangana", rank: "#40", type: 'college' },
      { name: "Bangalore University", location: "Bangalore, Karnataka", rank: "#41", type: 'college' },
      { name: "Chennai Mathematical Institute", location: "Chennai, Tamil Nadu", rank: "#42", type: 'college' },
      { name: "National Institute of Science Education", location: "Bhubaneswar, Odisha", rank: "#43", type: 'college' },
      { name: "Indian Institute of Science Education", location: "Pune, Maharashtra", rank: "#44", type: 'college' },
      { name: "Daulat Ram College", location: "New Delhi", rank: "#45", type: 'college' },
      { name: "Zakir Husain Delhi College", location: "New Delhi", rank: "#46", type: 'college' },
      { name: "Shri Ram College of Commerce", location: "New Delhi", rank: "#47", type: 'college' },
      { name: "Jesus and Mary College", location: "New Delhi", rank: "#48", type: 'college' },
      { name: "Kamala Nehru College", location: "New Delhi", rank: "#49", type: 'college' },
      { name: "Maitreyi College", location: "New Delhi", rank: "#50", type: 'college' }
    ],

    "BA": [
      { name: "St. Stephen's College", location: "New Delhi", rank: "#1", type: 'college' },
      { name: "Hindu College", location: "New Delhi", rank: "#2", type: 'college' },
      { name: "Lady Shri Ram College", location: "New Delhi", rank: "#3", type: 'college' },
      { name: "Miranda House", location: "New Delhi", rank: "#4", type: 'college' },
      { name: "Ramjas College", location: "New Delhi", rank: "#5", type: 'college' },
      { name: "Hansraj College", location: "New Delhi", rank: "#6", type: 'college' },
      { name: "St. Xavier's College Mumbai", location: "Mumbai, Maharashtra", rank: "#7", type: 'college' },
      { name: "Presidency College", location: "Kolkata, West Bengal", rank: "#8", type: 'college' },
      { name: "Loyola College", location: "Chennai, Tamil Nadu", rank: "#9", type: 'college' },
      { name: "Christ University", location: "Bangalore, Karnataka", rank: "#10", type: 'college' },
      { name: "St. Xavier's College Kolkata", location: "Kolkata, West Bengal", rank: "#11", type: 'college' },
      { name: "Madras Christian College", location: "Chennai, Tamil Nadu", rank: "#12", type: 'college' },
      { name: "Fergusson College", location: "Pune, Maharashtra", rank: "#13", type: 'college' },
      { name: "JNU Delhi", location: "New Delhi", rank: "#14", type: 'college' },
      { name: "Kirori Mal College", location: "New Delhi", rank: "#15", type: 'college' },
      { name: "SGTB Khalsa College", location: "New Delhi", rank: "#16", type: 'college' },
      { name: "Gargi College", location: "New Delhi", rank: "#17", type: 'college' },
      { name: "Daulat Ram College", location: "New Delhi", rank: "#18", type: 'college' },
      { name: "Kamala Nehru College", location: "New Delhi", rank: "#19", type: 'college' },
      { name: "Jesus and Mary College", location: "New Delhi", rank: "#20", type: 'college' },
      { name: "Jai Hind College", location: "Mumbai, Maharashtra", rank: "#21", type: 'college' },
      { name: "Wilson College", location: "Mumbai, Maharashtra", rank: "#22", type: 'college' },
      { name: "Sophia College", location: "Mumbai, Maharashtra", rank: "#23", type: 'college' },
      { name: "Mithibai College", location: "Mumbai, Maharashtra", rank: "#24", type: 'college' },
      { name: "Mount Carmel College", location: "Bangalore, Karnataka", rank: "#25", type: 'college' },
      { name: "St. Joseph's College", location: "Bangalore, Karnataka", rank: "#26", type: 'college' },
      { name: "Stella Maris College", location: "Chennai, Tamil Nadu", rank: "#27", type: 'college' },
      { name: "Ethiraj College for Women", location: "Chennai, Tamil Nadu", rank: "#28", type: 'college' },
      { name: "Symbiosis College", location: "Pune, Maharashtra", rank: "#29", type: 'college' },
      { name: "Banaras Hindu University", location: "Varanasi, UP", rank: "#30", type: 'college' },
      { name: "Aligarh Muslim University", location: "Aligarh, UP", rank: "#31", type: 'college' },
      { name: "Jadavpur University", location: "Kolkata, West Bengal", rank: "#32", type: 'college' },
      { name: "Panjab University", location: "Chandigarh", rank: "#33", type: 'college' },
      { name: "University of Hyderabad", location: "Hyderabad, Telangana", rank: "#34", type: 'college' },
      { name: "Zakir Husain Delhi College", location: "New Delhi", rank: "#35", type: 'college' },
      { name: "Maitreyi College", location: "New Delhi", rank: "#36", type: 'college' },
      { name: "Deen Dayal Upadhyaya College", location: "New Delhi", rank: "#37", type: 'college' },
      { name: "Indraprastha College for Women", location: "New Delhi", rank: "#38", type: 'college' },
      { name: "Ramakrishna Mission Vivekananda", location: "Howrah, West Bengal", rank: "#39", type: 'college' },
      { name: "Osmania University", location: "Hyderabad, Telangana", rank: "#40", type: 'college' },
      { name: "Savitribai Phule Pune University", location: "Pune, Maharashtra", rank: "#41", type: 'college' },
      { name: "Bangalore University", location: "Bangalore, Karnataka", rank: "#42", type: 'college' },
      { name: "Kurukshetra University", location: "Kurukshetra, Haryana", rank: "#43", type: 'college' },
      { name: "Calcutta University", location: "Kolkata, West Bengal", rank: "#44", type: 'college' },
      { name: "Mumbai University", location: "Mumbai, Maharashtra", rank: "#45", type: 'college' },
      { name: "Anna University", location: "Chennai, Tamil Nadu", rank: "#46", type: 'college' },
      { name: "Jamia Millia Islamia", location: "New Delhi", rank: "#47", type: 'college' },
      { name: "Ambedkar University", location: "New Delhi", rank: "#48", type: 'college' },
      { name: "IGNOU", location: "New Delhi", rank: "#49", type: 'college' },
      { name: "Lucknow University", location: "Lucknow, UP", rank: "#50", type: 'college' }
    ],

    "B.Com": [
      { name: "Shri Ram College of Commerce", location: "New Delhi", rank: "#1", type: 'college' },
      { name: "Lady Shri Ram College", location: "New Delhi", rank: "#2", type: 'college' },
      { name: "Hindu College", location: "New Delhi", rank: "#3", type: 'college' },
      { name: "St. Xavier's College Mumbai", location: "Mumbai, Maharashtra", rank: "#4", type: 'college' },
      { name: "Loyola College", location: "Chennai, Tamil Nadu", rank: "#5", type: 'college' },
      { name: "Christ University", location: "Bangalore, Karnataka", rank: "#6", type: 'college' },
      { name: "Hansraj College", location: "New Delhi", rank: "#7", type: 'college' },
      { name: "Ramjas College", location: "New Delhi", rank: "#8", type: 'college' },
      { name: "St. Xavier's College Kolkata", location: "Kolkata, West Bengal", rank: "#9", type: 'college' },
      { name: "Presidency College", location: "Kolkata, West Bengal", rank: "#10", type: 'college' },
      { name: "Madras Christian College", location: "Chennai, Tamil Nadu", rank: "#11", type: 'college' },
      { name: "Kirori Mal College", location: "New Delhi", rank: "#12", type: 'college' },
      { name: "SGTB Khalsa College", location: "New Delhi", rank: "#13", type: 'college' },
      { name: "Deen Dayal Upadhyaya College", location: "New Delhi", rank: "#14", type: 'college' },
      { name: "Symbiosis College of Arts and Commerce", location: "Pune, Maharashtra", rank: "#15", type: 'college' },
      { name: "Narsee Monjee College", location: "Mumbai, Maharashtra", rank: "#16", type: 'college' },
      { name: "HR College of Commerce", location: "Mumbai, Maharashtra", rank: "#17", type: 'college' },
      { name: "Jai Hind College", location: "Mumbai, Maharashtra", rank: "#18", type: 'college' },
      { name: "Mithibai College", location: "Mumbai, Maharashtra", rank: "#19", type: 'college' },
      { name: "Wilson College", location: "Mumbai, Maharashtra", rank: "#20", type: 'college' },
      { name: "St. Joseph's College of Commerce", location: "Bangalore, Karnataka", rank: "#21", type: 'college' },
      { name: "Mount Carmel College", location: "Bangalore, Karnataka", rank: "#22", type: 'college' },
      { name: "Stella Maris College", location: "Chennai, Tamil Nadu", rank: "#23", type: 'college' },
      { name: "Ethiraj College for Women", location: "Chennai, Tamil Nadu", rank: "#24", type: 'college' },
      { name: "Fergusson College", location: "Pune, Maharashtra", rank: "#25", type: 'college' },
      { name: "Gargi College", location: "New Delhi", rank: "#26", type: 'college' },
      { name: "Miranda House", location: "New Delhi", rank: "#27", type: 'college' },
      { name: "Kamala Nehru College", location: "New Delhi", rank: "#28", type: 'college' },
      { name: "Daulat Ram College", location: "New Delhi", rank: "#29", type: 'college' },
      { name: "Jesus and Mary College", location: "New Delhi", rank: "#30", type: 'college' },
      { name: "Indraprastha College for Women", location: "New Delhi", rank: "#31", type: 'college' },
      { name: "Sri Venkateswara College", location: "New Delhi", rank: "#32", type: 'college' },
      { name: "Atma Ram Sanatan Dharma College", location: "New Delhi", rank: "#33", type: 'college' },
      { name: "Shaheed Sukhdev College", location: "New Delhi", rank: "#34", type: 'college' },
      { name: "Zakir Husain Delhi College", location: "New Delhi", rank: "#35", type: 'college' },
      { name: "SIES College of Commerce", location: "Mumbai, Maharashtra", rank: "#36", type: 'college' },
      { name: "Poddar College", location: "Mumbai, Maharashtra", rank: "#37", type: 'college' },
      { name: "K.J. Somaiya College", location: "Mumbai, Maharashtra", rank: "#38", type: 'college' },
      { name: "Sophia College", location: "Mumbai, Maharashtra", rank: "#39", type: 'college' },
      { name: "Ramakrishna Mission Vivekananda", location: "Howrah, West Bengal", rank: "#40", type: 'college' },
      { name: "Jadavpur University", location: "Kolkata, West Bengal", rank: "#41", type: 'college' },
      { name: "Panjab University", location: "Chandigarh", rank: "#42", type: 'college' },
      { name: "Banaras Hindu University", location: "Varanasi, UP", rank: "#43", type: 'college' },
      { name: "Osmania University", location: "Hyderabad, Telangana", rank: "#44", type: 'college' },
      { name: "Bangalore University", location: "Bangalore, Karnataka", rank: "#45", type: 'college' },
      { name: "Calcutta University", location: "Kolkata, West Bengal", rank: "#46", type: 'college' },
      { name: "Mumbai University", location: "Mumbai, Maharashtra", rank: "#47", type: 'college' },
      { name: "Anna University", location: "Chennai, Tamil Nadu", rank: "#48", type: 'college' },
      { name: "Amity University", location: "Noida, UP", rank: "#49", type: 'college' },
      { name: "Lovely Professional University", location: "Phagwara, Punjab", rank: "#50", type: 'college' }
    ],

    "BCA": [
      { name: "Christ University", location: "Bangalore, Karnataka", rank: "#1", type: 'college' },
      { name: "Symbiosis Institute of Computer Studies", location: "Pune, Maharashtra", rank: "#2", type: 'college' },
      { name: "Loyola College", location: "Chennai, Tamil Nadu", rank: "#3", type: 'college' },
      { name: "Presidency College", location: "Bangalore, Karnataka", rank: "#4", type: 'college' },
      { name: "St. Xavier's College Mumbai", location: "Mumbai, Maharashtra", rank: "#5", type: 'college' },
      { name: "Madras Christian College", location: "Chennai, Tamil Nadu", rank: "#6", type: 'college' },
      { name: "Amity University", location: "Noida, UP", rank: "#7", type: 'college' },
      { name: "SRM University", location: "Chennai, Tamil Nadu", rank: "#8", type: 'college' },
      { name: "VIT Vellore", location: "Vellore, Tamil Nadu", rank: "#9", type: 'college' },
      { name: "Lovely Professional University", location: "Phagwara, Punjab", rank: "#10", type: 'college' },
      { name: "Chandigarh University", location: "Mohali, Punjab", rank: "#11", type: 'college' },
      { name: "MIT World Peace University", location: "Pune, Maharashtra", rank: "#12", type: 'college' },
      { name: "Bharati Vidyapeeth", location: "Pune, Maharashtra", rank: "#13", type: 'college' },
      { name: "NMIMS Mumbai", location: "Mumbai, Maharashtra", rank: "#14", type: 'college' },
      { name: "Kristu Jayanti College", location: "Bangalore, Karnataka", rank: "#15", type: 'college' },
      { name: "Mount Carmel College", location: "Bangalore, Karnataka", rank: "#16", type: 'college' },
      { name: "St. Joseph's College", location: "Bangalore, Karnataka", rank: "#17", type: 'college' },
      { name: "Jain University", location: "Bangalore, Karnataka", rank: "#18", type: 'college' },
      { name: "Garden City University", location: "Bangalore, Karnataka", rank: "#19", type: 'college' },
      { name: "Acharya Institute", location: "Bangalore, Karnataka", rank: "#20", type: 'college' },
      { name: "Manipal Academy", location: "Manipal, Karnataka", rank: "#21", type: 'college' },
      { name: "Chandigarh Group of Colleges", location: "Mohali, Punjab", rank: "#22", type: 'college' },
      { name: "DAV College", location: "Chandigarh", rank: "#23", type: 'college' },
      { name: "Panjab University", location: "Chandigarh", rank: "#24", type: 'college' },
      { name: "Guru Gobind Singh Indraprastha University", location: "New Delhi", rank: "#25", type: 'college' },
      { name: "Maharaja Agrasen College", location: "New Delhi", rank: "#26", type: 'college' },
      { name: "Vivekananda Institute", location: "New Delhi", rank: "#27", type: 'college' },
      { name: "IIMS College", location: "Jaipur, Rajasthan", rank: "#28", type: 'college' },
      { name: "Apex University", location: "Jaipur, Rajasthan", rank: "#29", type: 'college' },
      { name: "Suresh Gyan Vihar University", location: "Jaipur, Rajasthan", rank: "#30", type: 'college' },
      { name: "Institute of Management Studies", location: "Noida, UP", rank: "#31", type: 'college' },
      { name: "JECRC University", location: "Jaipur, Rajasthan", rank: "#32", type: 'college' },
      { name: "Brainware University", location: "Kolkata, West Bengal", rank: "#33", type: 'college' },
      { name: "St. Xavier's College Kolkata", location: "Kolkata, West Bengal", rank: "#34", type: 'college' },
      { name: "Techno India University", location: "Kolkata, West Bengal", rank: "#35", type: 'college' },
      { name: "Calcutta University", location: "Kolkata, West Bengal", rank: "#36", type: 'college' },
      { name: "Jadavpur University", location: "Kolkata, West Bengal", rank: "#37", type: 'college' },
      { name: "NSHM College", location: "Kolkata, West Bengal", rank: "#38", type: 'college' },
      { name: "Stella Maris College", location: "Chennai, Tamil Nadu", rank: "#39", type: 'college' },
      { name: "Ethiraj College", location: "Chennai, Tamil Nadu", rank: "#40", type: 'college' },
      { name: "DG Vaishnav College", location: "Chennai, Tamil Nadu", rank: "#41", type: 'college' },
      { name: "MOP Vaishnav College", location: "Chennai, Tamil Nadu", rank: "#42", type: 'college' },
      { name: "Women's Christian College", location: "Chennai, Tamil Nadu", rank: "#43", type: 'college' },
      { name: "Hindustan Institute", location: "Chennai, Tamil Nadu", rank: "#44", type: 'college' },
      { name: "Saveetha University", location: "Chennai, Tamil Nadu", rank: "#45", type: 'college' },
      { name: "Jagan Institute", location: "Nellore, Andhra Pradesh", rank: "#46", type: 'college' },
      { name: "Osmania University", location: "Hyderabad, Telangana", rank: "#47", type: 'college' },
      { name: "CBIT", location: "Hyderabad, Telangana", rank: "#48", type: 'college' },
      { name: "Nizam College", location: "Hyderabad, Telangana", rank: "#49", type: 'college' },
      { name: "St. Francis College", location: "Hyderabad, Telangana", rank: "#50", type: 'college' }
    ]
  };

  currentFilter: string = 'ALL';
  displayedColleges: College[] = [];
  paginatedColleges: College[] = [];

  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
    private router: Router
  ) { }

  ngAfterViewInit(): void {
    setTimeout(() => {
      const typedElement = document.getElementById('typed');
      if (typedElement) {
        this.typed = new Typed('#typed', {
          strings: [
            'Find the Best Colleges and Courses for your Future!',
            'Discover Your Dream Career with us!',
            'Explore Education Opportunities!',
            'Choose the Right Path for your Career!'
          ],
          typeSpeed: 60,
          backSpeed: 30,
          backDelay: 2000,
          startDelay: 500,
          loop: true,
          showCursor: true,
          cursorChar: '',
          autoInsertCss: true
        });
      }
    }, 100);

    this.displayColleges('ALL');
  }

  onSearchInput(): void {
    if (this.searchQuery.trim().length === 0) {
      this.showSearchResults = false;
      this.searchResults = [];
      return;
    }

    if (this.searchQuery.trim().length < 2) {
      return;
    }

    this.isSearching = true;
    this.performSearch();
  }

  performSearch(): void {
    const query = this.searchQuery.toLowerCase().trim();
    const results: SearchResult[] = [];
    const collegeNames = new Set<string>();

    Object.values(this.colleges).forEach(collegeList => {
      collegeList.forEach(college => {
        if (college.name.toLowerCase().includes(query) ||
          college.location.toLowerCase().includes(query)) {
          if (!collegeNames.has(college.name)) {
            collegeNames.add(college.name);
            results.push(college);
          }
        }
      });
    });

    this.courses.forEach(course => {
      if (course.name.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query)) {
        results.push(course);
      }
    });

    this.exams.forEach(exam => {
      if (exam.name.toLowerCase().includes(query) ||
        exam.fullName.toLowerCase().includes(query)) {
        results.push(exam);
      }
    });

    this.searchResults = results;
    this.showSearchResults = true;
    this.isSearching = false;
  }

  onSearchResultClick(result: SearchResult): void {
    if (result.type === 'college') {
      const college = result as College;
      const collegeId = college.name.toLowerCase().replace(/\s+/g, '-');
      this.router.navigate(['/college-details', collegeId]);
    } else if (result.type === 'course') {
      const course = result as Course;
      this.displayColleges(course.name);
      this.searchQuery = '';
      this.showSearchResults = false;

      const topCollegesSection = document.querySelector('.top-colleges-section');
      if (topCollegesSection) {
        topCollegesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (result.type === 'exam') {
      this.searchQuery = '';
      this.showSearchResults = false;

      const examsSection = document.querySelector('.top-exams-section');
      if (examsSection) {
        examsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  onSearchClick(): void {
    if (this.searchQuery.trim().length > 0) {
      this.performSearch();
    }
  }

  closeSearchResults(): void {
    this.showSearchResults = false;
  }

  onClickOutside(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.search-bar')) {
      this.closeSearchResults();
    }
  }

  displayColleges(course: string): void {
    this.currentFilter = course;
    this.displayedColleges = this.colleges[course] || [];
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.displayedColleges.length / this.itemsPerPage);
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedColleges = this.displayedColleges.slice(startIndex, endIndex);
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();

      const tableSection = document.querySelector('.top-colleges-section');
      if (tableSection) {
        tableSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;

    if (this.totalPages <= maxPagesToShow) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, this.currentPage - 2);
      let endPage = Math.min(this.totalPages, startPage + maxPagesToShow - 1);

      if (endPage - startPage < maxPagesToShow - 1) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  }

  onFilterClick(filter: string): void {
    this.displayColleges(filter);
  }

  isFilterActive(filter: string): boolean {
    return this.currentFilter === filter;
  }

  getPaginationInfo(): string {
    const start = (this.currentPage - 1) * this.itemsPerPage + 1;
    const end = Math.min(this.currentPage * this.itemsPerPage, this.displayedColleges.length);
    return `Showing ${start} - ${end} of ${this.displayedColleges.length} colleges`;
  }

  toggleCard(index: number, event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    if (this.expandedCards.has(index)) {
      this.expandedCards.delete(index);
    } else {
      this.expandedCards.add(index);
    }
  }

  isCardExpanded(index: number): boolean {
    return this.expandedCards.has(index);
  }

  toggleSeeAll(event: Event): void {
    event.preventDefault();
    this.showAdditionalCards = !this.showAdditionalCards;

    if (this.showAdditionalCards) {
      setTimeout(() => {
        const additionalCards = this.el.nativeElement.querySelector('#additionalCards');
        if (additionalCards) {
          additionalCards.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
          });
        }
      }, 300);
    }
  }

  ngOnDestroy(): void {
    if (this.typed) {
      this.typed.destroy();
    }
  }
}
