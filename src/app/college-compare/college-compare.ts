// college-compare.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface College {
  id: number;
  name: string;
  fullName: string;
  location: string;
  state: string;
  image: string;
  rank: number;
  rating: number;
  type: string;
  courses: { btech: number; mtech: number; total: number };
  fees: { firstYear: string; hostel: string; total: string; duration: string };
  placements: { average: string; highest: string; median: string; placementRate: string; topRecruiters: string[] };
  facilities: { hostel: string; library: string; sports: string; labs: string; wifi: string; cafeteria: string };
  eligibility: { exam: string; cutoff: string };
  generalDetails: { duration: string; courseOffered: string; totalSeats: number; mode: string };
  reviews: { overall: number; academics: number; accommodation: number; faculty: number; infrastructure: number; placements: number; totalReviews: number };
}

@Component({
  selector: 'app-college-compare',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './college-compare.html',
  styleUrls: ['./college-compare.css']
})
export class CollegeCompareComponent {
  selectedColleges: (College | null)[] = [null, null, null];
  selectedCourses: (string | null)[] = [null, null, null];
  showDropdown: number | null = null;
  showCourseDropdown: number | null = null;
  searchTerm: string = '';
  courseSearchTerm: string = '';
  showComparison: boolean = false;
  activeTab: string = 'course';

  availableCourses: string[] = [
    "Bachelor of Technology [B.Tech] (Computer Science and Engineering)",
    "Bachelor of Technology [B.Tech] (Mechanical Engineering)",
    "Bachelor of Technology [B.Tech] (Electrical Engineering)",
    "Bachelor of Technology [B.Tech] (Civil Engineering)",
    "Bachelor of Technology [B.Tech] (Electronics and Communication)",
    "Bachelor of Technology [B.Tech] (Information Technology)",
    "Bachelor of Technology [B.Tech] (Chemical Engineering)",
    "Bachelor of Technology [B.Tech] (Aerospace Engineering)",
    "Bachelor of Science [B.Sc] (Nursing)",
    "Master of Business Administration [MBA]",
    "Master of Technology [M.Tech] (Computer Science)",
    "Master of Technology [M.Tech] (Data Science)",
    "Bachelor of Arts + Bachelor of Law [BALLB] {Hons.}",
    "Master of Computer Applications [M.C.A]",
    "Bachelor of Architecture [B.Arch]"
  ];

  availableColleges: College[] = [
    {
      id: 1, name: "IIT Madras", fullName: "Indian Institute of Technology Madras",
      location: "Chennai", state: "Tamil Nadu",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=200&fit=crop",
      rank: 1, rating: 4.8, type: "Government",
      courses: { btech: 27, mtech: 45, total: 135 },
      fees: { firstYear: "₹2,53,417", hostel: "₹20,051", total: "₹9,38,668", duration: "4 Years" },
      placements: { average: "₹21 LPA", highest: "₹1.8 Cr", median: "₹18 LPA", placementRate: "95%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Samsung", "Oracle"] },
      facilities: { hostel: "Excellent - 18 hostels", library: "4 lakh books", sports: "Olympic-size pool",
        labs: "State-of-the-art", wifi: "High-speed", cafeteria: "Multiple canteens" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 87, mode: "Full Time" },
      reviews: { overall: 4.8, academics: 4.9, accommodation: 4.6, faculty: 4.9, infrastructure: 4.8,
        placements: 4.9, totalReviews: 2847 }
    },
    {
      id: 2, name: "IIT Delhi", fullName: "Indian Institute of Technology Delhi",
      location: "New Delhi", state: "Delhi",
      image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=200&fit=crop",
      rank: 2, rating: 4.7, type: "Government",
      courses: { btech: 24, mtech: 42, total: 128 },
      fees: { firstYear: "₹2,54,650", hostel: "₹22,400", total: "₹9,45,000", duration: "4 Years" },
      placements: { average: "₹20 LPA", highest: "₹1.5 Cr", median: "₹17 LPA", placementRate: "94%",
        topRecruiters: ["Google", "Microsoft", "Amazon", "Intel", "Adobe"] },
      facilities: { hostel: "Excellent - 14 hostels", library: "3.5 lakh books", sports: "Multiple complexes",
        labs: "World-class", wifi: "High-speed", cafeteria: "6 cafeterias" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 82, mode: "Full Time" },
      reviews: { overall: 4.7, academics: 4.8, accommodation: 4.5, faculty: 4.8, infrastructure: 4.7,
        placements: 4.8, totalReviews: 2634 }
    },
    {
      id: 3, name: "IIT Bombay", fullName: "Indian Institute of Technology Bombay",
      location: "Mumbai", state: "Maharashtra",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop",
      rank: 3, rating: 4.7, type: "Government",
      courses: { btech: 25, mtech: 40, total: 130 },
      fees: { firstYear: "₹2,55,000", hostel: "₹21,500", total: "₹9,42,000", duration: "4 Years" },
      placements: { average: "₹19 LPA", highest: "₹1.4 Cr", median: "₹16.5 LPA", placementRate: "93%",
        topRecruiters: ["Microsoft", "Goldman Sachs", "Amazon", "Google", "DE Shaw"] },
      facilities: { hostel: "Good - 17 hostels", library: "4.2 lakh books", sports: "Extensive facilities",
        labs: "Advanced research", wifi: "Campus-wide", cafeteria: "Multiple options" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 95, mode: "Full Time" },
      reviews: { overall: 4.7, academics: 4.8, accommodation: 4.4, faculty: 4.7, infrastructure: 4.8,
        placements: 4.8, totalReviews: 2523 }
    },
    {
      id: 4, name: "IIT Kanpur", fullName: "Indian Institute of Technology Kanpur",
      location: "Kanpur", state: "Uttar Pradesh",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=200&fit=crop",
      rank: 4, rating: 4.6, type: "Government",
      courses: { btech: 23, mtech: 38, total: 120 },
      fees: { firstYear: "₹2,52,000", hostel: "₹19,500", total: "₹9,30,000", duration: "4 Years" },
      placements: { average: "₹18 LPA", highest: "₹1.3 Cr", median: "₹16 LPA", placementRate: "92%",
        topRecruiters: ["Microsoft", "Amazon", "Google", "Samsung", "Qualcomm"] },
      facilities: { hostel: "Excellent - 13 hostels", library: "3.8 lakh books", sports: "Sports complex",
        labs: "Research-oriented", wifi: "High-speed", cafeteria: "5 canteens" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 78, mode: "Full Time" },
      reviews: { overall: 4.6, academics: 4.7, accommodation: 4.5, faculty: 4.7, infrastructure: 4.6,
        placements: 4.7, totalReviews: 2234 }
    },
    {
      id: 5, name: "IIT Kharagpur", fullName: "Indian Institute of Technology Kharagpur",
      location: "Kharagpur", state: "West Bengal",
      image: "https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400&h=200&fit=crop",
      rank: 5, rating: 4.6, type: "Government",
      courses: { btech: 26, mtech: 44, total: 132 },
      fees: { firstYear: "₹2,51,500", hostel: "₹18,800", total: "₹9,25,000", duration: "4 Years" },
      placements: { average: "₹17 LPA", highest: "₹1.2 Cr", median: "₹15 LPA", placementRate: "91%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Oracle", "Cisco"] },
      facilities: { hostel: "Good - 20 hostels", library: "4.5 lakh books", sports: "Largest sports complex",
        labs: "Well-equipped", wifi: "Campus-wide", cafeteria: "Multiple dining" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 102, mode: "Full Time" },
      reviews: { overall: 4.6, academics: 4.6, accommodation: 4.4, faculty: 4.6, infrastructure: 4.7,
        placements: 4.6, totalReviews: 2456 }
    },
    {
      id: 6, name: "IIT Roorkee", fullName: "Indian Institute of Technology Roorkee",
      location: "Roorkee", state: "Uttarakhand",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop",
      rank: 6, rating: 4.5, type: "Government",
      courses: { btech: 22, mtech: 40, total: 118 },
      fees: { firstYear: "₹2,53,200", hostel: "₹20,200", total: "₹9,35,000", duration: "4 Years" },
      placements: { average: "₹16 LPA", highest: "₹1.1 Cr", median: "₹14.5 LPA", placementRate: "90%",
        topRecruiters: ["Microsoft", "Amazon", "Google", "Adobe", "Texas Instruments"] },
      facilities: { hostel: "Good - 12 hostels", library: "3.2 lakh books", sports: "Good facilities",
        labs: "Modern labs", wifi: "High-speed", cafeteria: "4 canteens" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 76, mode: "Full Time" },
      reviews: { overall: 4.5, academics: 4.6, accommodation: 4.3, faculty: 4.5, infrastructure: 4.5,
        placements: 4.6, totalReviews: 2123 }
    },
    {
      id: 7, name: "IIT Guwahati", fullName: "Indian Institute of Technology Guwahati",
      location: "Guwahati", state: "Assam",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=200&fit=crop",
      rank: 7, rating: 4.5, type: "Government",
      courses: { btech: 21, mtech: 36, total: 112 },
      fees: { firstYear: "₹2,50,800", hostel: "₹19,000", total: "₹9,20,000", duration: "4 Years" },
      placements: { average: "₹15.5 LPA", highest: "₹1.0 Cr", median: "₹14 LPA", placementRate: "89%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Samsung", "Qualcomm"] },
      facilities: { hostel: "Excellent - Scenic campus", library: "3 lakh books", sports: "Multiple facilities",
        labs: "Research-focused", wifi: "High-speed", cafeteria: "3 canteens" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 68, mode: "Full Time" },
      reviews: { overall: 4.5, academics: 4.6, accommodation: 4.5, faculty: 4.5, infrastructure: 4.4,
        placements: 4.5, totalReviews: 1987 }
    },
    {
      id: 8, name: "BITS Pilani", fullName: "Birla Institute of Technology and Science",
      location: "Pilani", state: "Rajasthan",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop",
      rank: 8, rating: 4.5, type: "Private",
      courses: { btech: 20, mtech: 35, total: 98 },
      fees: { firstYear: "₹4,95,000", hostel: "₹32,000", total: "₹19,80,000", duration: "4 Years" },
      placements: { average: "₹15 LPA", highest: "₹1.4 Cr", median: "₹13 LPA", placementRate: "89%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Oracle", "Cisco"] },
      facilities: { hostel: "Excellent - AC rooms", library: "Well-stocked", sports: "Multiple facilities",
        labs: "State-of-the-art", wifi: "High-speed", cafeteria: "Multiple options" },
      eligibility: { exam: "BITSAT", cutoff: "10+2 with 75% + BITSAT" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 85, mode: "Full Time" },
      reviews: { overall: 4.5, academics: 4.6, accommodation: 4.6, faculty: 4.5, infrastructure: 4.5,
        placements: 4.5, totalReviews: 1876 }
    },
    {
      id: 9, name: "IIT Hyderabad", fullName: "Indian Institute of Technology Hyderabad",
      location: "Hyderabad", state: "Telangana",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=200&fit=crop",
      rank: 9, rating: 4.4, type: "Government",
      courses: { btech: 19, mtech: 32, total: 95 },
      fees: { firstYear: "₹2,49,500", hostel: "₹18,500", total: "₹9,15,000", duration: "4 Years" },
      placements: { average: "₹14.8 LPA", highest: "₹95 LPA", median: "₹13.5 LPA", placementRate: "88%",
        topRecruiters: ["Microsoft", "Amazon", "Google", "Adobe", "Qualcomm"] },
      facilities: { hostel: "Modern hostels", library: "Digital library", sports: "Good facilities",
        labs: "Advanced labs", wifi: "High-speed", cafeteria: "2 canteens" },
      eligibility: { exam: "JEE Advanced", cutoff: "10+2 with 75% + JEE Advanced" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 65, mode: "Full Time" },
      reviews: { overall: 4.4, academics: 4.5, accommodation: 4.3, faculty: 4.4, infrastructure: 4.4,
        placements: 4.5, totalReviews: 1654 }
    },
    {
      id: 10, name: "NIT Trichy", fullName: "National Institute of Technology Tiruchirappalli",
      location: "Tiruchirappalli", state: "Tamil Nadu",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop",
      rank: 10, rating: 4.4, type: "Government",
      courses: { btech: 18, mtech: 32, total: 95 },
      fees: { firstYear: "₹1,62,500", hostel: "₹15,000", total: "₹5,50,000", duration: "4 Years" },
      placements: { average: "₹14 LPA", highest: "₹75 LPA", median: "₹12 LPA", placementRate: "88%",
        topRecruiters: ["Microsoft", "Amazon", "Zoho", "Infosys", "TCS"] },
      facilities: { hostel: "Good - 16 hostels", library: "2.5 lakh books", sports: "Good facilities",
        labs: "Modern labs", wifi: "Campus WiFi", cafeteria: "4 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 72, mode: "Full Time" },
      reviews: { overall: 4.4, academics: 4.5, accommodation: 4.2, faculty: 4.4, infrastructure: 4.4,
        placements: 4.5, totalReviews: 1654 }
    },
    {
      id: 11, name: "IIIT Hyderabad", fullName: "International Institute of Information Technology",
      location: "Hyderabad", state: "Telangana",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop",
      rank: 11, rating: 4.6, type: "Government",
      courses: { btech: 12, mtech: 25, total: 62 },
      fees: { firstYear: "₹3,25,000", hostel: "₹25,000", total: "₹12,00,000", duration: "4 Years" },
      placements: { average: "₹24 LPA", highest: "₹1.8 Cr", median: "₹22 LPA", placementRate: "96%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Adobe", "Qualcomm"] },
      facilities: { hostel: "Excellent - Modern", library: "Digital library", sports: "Good facilities",
        labs: "Research-oriented", wifi: "High-speed", cafeteria: "Multiple canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 45, mode: "Full Time" },
      reviews: { overall: 4.6, academics: 4.8, accommodation: 4.5, faculty: 4.7, infrastructure: 4.5,
        placements: 4.8, totalReviews: 1234 }
    },
    {
      id: 12, name: "NIT Surathkal", fullName: "National Institute of Technology Karnataka",
      location: "Surathkal", state: "Karnataka",
      image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=200&fit=crop",
      rank: 12, rating: 4.3, type: "Government",
      courses: { btech: 17, mtech: 30, total: 88 },
      fees: { firstYear: "₹1,65,000", hostel: "₹16,000", total: "₹5,60,000", duration: "4 Years" },
      placements: { average: "₹13.5 LPA", highest: "₹65 LPA", median: "₹11.5 LPA", placementRate: "87%",
        topRecruiters: ["Microsoft", "Amazon", "Google", "Intel", "Qualcomm"] },
      facilities: { hostel: "Beach-side hostels", library: "2.8 lakh books", sports: "Beach sports",
        labs: "Modern labs", wifi: "High-speed", cafeteria: "3 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 68, mode: "Full Time" },
      reviews: { overall: 4.3, academics: 4.4, accommodation: 4.4, faculty: 4.3, infrastructure: 4.3,
        placements: 4.4, totalReviews: 1543 }
    },
    {
      id: 13, name: "NIT Warangal", fullName: "National Institute of Technology Warangal",
      location: "Warangal", state: "Telangana",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=200&fit=crop",
      rank: 13, rating: 4.3, type: "Government",
      courses: { btech: 16, mtech: 29, total: 86 },
      fees: { firstYear: "₹1,61,000", hostel: "₹14,500", total: "₹5,45,000", duration: "4 Years" },
      placements: { average: "₹13 LPA", highest: "₹60 LPA", median: "₹11 LPA", placementRate: "86%",
        topRecruiters: ["Microsoft", "Amazon", "Google", "Cisco", "Oracle"] },
      facilities: { hostel: "Good - 14 hostels", library: "2.6 lakh books", sports: "Sports complex",
        labs: "Well-equipped", wifi: "Campus WiFi", cafeteria: "4 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 65, mode: "Full Time" },
      reviews: { overall: 4.3, academics: 4.4, accommodation: 4.2, faculty: 4.3, infrastructure: 4.3,
        placements: 4.4, totalReviews: 1456 }
    },
    {
      id: 14, name: "IIIT Bangalore", fullName: "International Institute of Information Technology Bangalore",
      location: "Bangalore", state: "Karnataka",
      image: "https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400&h=200&fit=crop",
      rank: 14, rating: 4.4, type: "Government",
      courses: { btech: 10, mtech: 22, total: 58 },
      fees: { firstYear: "₹3,15,000", hostel: "₹24,000", total: "₹11,60,000", duration: "4 Years" },
      placements: { average: "₹22 LPA", highest: "₹1.5 Cr", median: "₹20 LPA", placementRate: "94%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Adobe", "Samsung"] },
      facilities: { hostel: "Modern hostels", library: "Digital resources", sports: "Sports facilities",
        labs: "Research labs", wifi: "High-speed", cafeteria: "2 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 40, mode: "Full Time" },
      reviews: { overall: 4.4, academics: 4.6, accommodation: 4.3, faculty: 4.5, infrastructure: 4.4,
        placements: 4.7, totalReviews: 987 }
    },
    {
      id: 15, name: "DTU Delhi", fullName: "Delhi Technological University",
      location: "New Delhi", state: "Delhi",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=200&fit=crop",
      rank: 15, rating: 4.3, type: "Government",
      courses: { btech: 16, mtech: 28, total: 78 },
      fees: { firstYear: "₹1,15,000", hostel: "₹12,000", total: "₹3,60,000", duration: "4 Years" },
      placements: { average: "₹12 LPA", highest: "₹65 LPA", median: "₹10 LPA", placementRate: "85%",
        topRecruiters: ["Microsoft", "Amazon", "Samsung", "Infosys", "Wipro"] },
      facilities: { hostel: "Good - 4 hostels", library: "Central Library", sports: "Sports complex",
        labs: "Well-equipped", wifi: "WiFi enabled", cafeteria: "3 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 92, mode: "Full Time" },
      reviews: { overall: 4.3, academics: 4.4, accommodation: 4.0, faculty: 4.3, infrastructure: 4.2,
        placements: 4.4, totalReviews: 1567 }
    },
    {
      id: 16, name: "VIT Vellore", fullName: "Vellore Institute of Technology",
      location: "Vellore", state: "Tamil Nadu",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=200&fit=crop",
      rank: 16, rating: 4.2, type: "Private",
      courses: { btech: 24, mtech: 35, total: 116 },
      fees: { firstYear: "₹1,98,000", hostel: "₹1,33,700", total: "₹7,83,000", duration: "4 Years" },
      placements: { average: "₹8 LPA", highest: "₹75 LPA", median: "₹7 LPA", placementRate: "82%",
        topRecruiters: ["Microsoft", "Amazon", "Cognizant", "Wipro", "TCS"] },
      facilities: { hostel: "Good - AC/non-AC", library: "Modern library", sports: "Sports complex",
        labs: "Well-equipped", wifi: "Campus-wide", cafeteria: "Food courts" },
      eligibility: { exam: "VITEEE", cutoff: "10+2 with 60% + VITEEE" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 1080, mode: "Full Time" },
      reviews: { overall: 4.2, academics: 4.3, accommodation: 4.2, faculty: 4.2, infrastructure: 4.4,
        placements: 4.0, totalReviews: 2456 }
    },
    {
      id: 17, name: "Manipal Institute", fullName: "Manipal Institute of Technology",
      location: "Manipal", state: "Karnataka",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop",
      rank: 17, rating: 4.1, type: "Private",
      courses: { btech: 22, mtech: 32, total: 98 },
      fees: { firstYear: "₹3,45,000", hostel: "₹1,20,000", total: "₹13,80,000", duration: "4 Years" },
      placements: { average: "₹7.5 LPA", highest: "₹45 LPA", median: "₹6.5 LPA", placementRate: "80%",
        topRecruiters: ["Infosys", "TCS", "Wipro", "Cognizant", "Accenture"] },
      facilities: { hostel: "Good facilities", library: "2.3 lakh books", sports: "Sports facilities",
        labs: "Modern labs", wifi: "Campus-wide", cafeteria: "Multiple options" },
      eligibility: { exam: "MET", cutoff: "10+2 with 60% + MET" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 850, mode: "Full Time" },
      reviews: { overall: 4.1, academics: 4.2, accommodation: 4.0, faculty: 4.1, infrastructure: 4.2,
        placements: 3.9, totalReviews: 1876 }
    },
    {
      id: 18, name: "SRM Chennai", fullName: "SRM Institute of Science and Technology",
      location: "Chennai", state: "Tamil Nadu",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=200&fit=crop",
      rank: 18, rating: 4.0, type: "Private",
      courses: { btech: 25, mtech: 38, total: 120 },
      fees: { firstYear: "₹2,50,000", hostel: "₹1,10,000", total: "₹10,00,000", duration: "4 Years" },
      placements: { average: "₹7 LPA", highest: "₹50 LPA", median: "₹6 LPA", placementRate: "78%",
        topRecruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "Tech Mahindra"] },
      facilities: { hostel: "AC/Non-AC options", library: "Modern library", sports: "Sports complex",
        labs: "Well-equipped", wifi: "Campus WiFi", cafeteria: "Food courts" },
      eligibility: { exam: "SRMJEEE", cutoff: "10+2 with 60% + SRMJEEE" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 1200, mode: "Full Time" },
      reviews: { overall: 4.0, academics: 4.1, accommodation: 3.9, faculty: 4.0, infrastructure: 4.2,
        placements: 3.8, totalReviews: 2234 }
    },
    {
      id: 19, name: "NSUT Delhi", fullName: "Netaji Subhas University of Technology",
      location: "New Delhi", state: "Delhi",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop",
      rank: 19, rating: 4.2, type: "Government",
      courses: { btech: 14, mtech: 24, total: 68 },
      fees: { firstYear: "₹1,12,000", hostel: "₹11,500", total: "₹3,50,000", duration: "4 Years" },
      placements: { average: "₹11 LPA", highest: "₹55 LPA", median: "₹9.5 LPA", placementRate: "84%",
        topRecruiters: ["Amazon", "Microsoft", "Samsung", "Adobe", "Oracle"] },
      facilities: { hostel: "Good hostels", library: "Well-stocked", sports: "Sports facilities",
        labs: "Modern labs", wifi: "WiFi enabled", cafeteria: "2 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 78, mode: "Full Time" },
      reviews: { overall: 4.2, academics: 4.3, accommodation: 4.0, faculty: 4.2, infrastructure: 4.1,
        placements: 4.3, totalReviews: 1345 }
    },
    {
      id: 20, name: "IIIT Delhi", fullName: "Indraprastha Institute of Information Technology Delhi",
      location: "New Delhi", state: "Delhi",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=200&fit=crop",
      rank: 20, rating: 4.4, type: "Government",
      courses: { btech: 8, mtech: 18, total: 48 },
      fees: { firstYear: "₹2,90,000", hostel: "₹22,000", total: "₹10,80,000", duration: "4 Years" },
      placements: { average: "₹20 LPA", highest: "₹1.2 Cr", median: "₹18 LPA", placementRate: "93%",
        topRecruiters: ["Microsoft", "Google", "Amazon", "Adobe", "Uber"] },
      facilities: { hostel: "Modern hostels", library: "Digital library", sports: "Sports facilities",
        labs: "Research labs", wifi: "High-speed", cafeteria: "Cafeteria" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 38, mode: "Full Time" },
      reviews: { overall: 4.4, academics: 4.6, accommodation: 4.3, faculty: 4.5, infrastructure: 4.3,
        placements: 4.7, totalReviews: 876 }
    },
    {
      id: 21, name: "PEC Chandigarh", fullName: "Punjab Engineering College",
      location: "Chandigarh", state: "Chandigarh",
      image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=200&fit=crop",
      rank: 21, rating: 4.1, type: "Government",
      courses: { btech: 13, mtech: 26, total: 72 },
      fees: { firstYear: "₹1,08,000", hostel: "₹10,800", total: "₹3,35,000", duration: "4 Years" },
      placements: { average: "₹10 LPA", highest: "₹48 LPA", median: "₹8.5 LPA", placementRate: "82%",
        topRecruiters: ["Amazon", "Microsoft", "Infosys", "Wipro", "TCS"] },
      facilities: { hostel: "Good hostels", library: "2 lakh books", sports: "Sports complex",
        labs: "Well-equipped", wifi: "Campus WiFi", cafeteria: "3 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 62, mode: "Full Time" },
      reviews: { overall: 4.1, academics: 4.2, accommodation: 3.9, faculty: 4.1, infrastructure: 4.0,
        placements: 4.2, totalReviews: 1234 }
    },
    {
      id: 22, name: "Jadavpur University", fullName: "Jadavpur University",
      location: "Kolkata", state: "West Bengal",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop",
      rank: 22, rating: 4.2, type: "Government",
      courses: { btech: 15, mtech: 28, total: 82 },
      fees: { firstYear: "₹12,500", hostel: "₹8,000", total: "₹82,000", duration: "4 Years" },
      placements: { average: "₹9.5 LPA", highest: "₹42 LPA", median: "₹8 LPA", placementRate: "80%",
        topRecruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "Amazon"] },
      facilities: { hostel: "Basic facilities", library: "2.5 lakh books", sports: "Sports ground",
        labs: "Decent labs", wifi: "Limited WiFi", cafeteria: "2 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 70, mode: "Full Time" },
      reviews: { overall: 4.2, academics: 4.3, accommodation: 3.8, faculty: 4.2, infrastructure: 3.9,
        placements: 4.0, totalReviews: 1456 }
    },
    {
      id: 23, name: "Anna University", fullName: "Anna University",
      location: "Chennai", state: "Tamil Nadu",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=200&fit=crop",
      rank: 23, rating: 4.0, type: "Government",
      courses: { btech: 20, mtech: 35, total: 105 },
      fees: { firstYear: "₹25,000", hostel: "₹15,000", total: "₹1,60,000", duration: "4 Years" },
      placements: { average: "₹6.5 LPA", highest: "₹35 LPA", median: "₹5.5 LPA", placementRate: "75%",
        topRecruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "HCL"] },
      facilities: { hostel: "Basic hostels", library: "3 lakh books", sports: "Sports facilities",
        labs: "Standard labs", wifi: "WiFi available", cafeteria: "Multiple canteens" },
      eligibility: { exam: "TNEA", cutoff: "10+2 with 50% + TNEA" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 950, mode: "Full Time" },
      reviews: { overall: 4.0, academics: 4.1, accommodation: 3.7, faculty: 4.0, infrastructure: 3.9,
        placements: 3.8, totalReviews: 2567 }
    },
    {
      id: 24, name: "COEP Pune", fullName: "College of Engineering Pune",
      location: "Pune", state: "Maharashtra",
      image: "https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400&h=200&fit=crop",
      rank: 24, rating: 4.1, type: "Government",
      courses: { btech: 14, mtech: 25, total: 74 },
      fees: { firstYear: "₹78,000", hostel: "₹25,000", total: "₹4,12,000", duration: "4 Years" },
      placements: { average: "₹8 LPA", highest: "₹40 LPA", median: "₹7 LPA", placementRate: "78%",
        topRecruiters: ["Infosys", "TCS", "Wipro", "Tech Mahindra", "Capgemini"] },
      facilities: { hostel: "Good hostels", library: "1.8 lakh books", sports: "Sports complex",
        labs: "Well-maintained", wifi: "Campus WiFi", cafeteria: "2 canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 75% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 65, mode: "Full Time" },
      reviews: { overall: 4.1, academics: 4.2, accommodation: 3.9, faculty: 4.1, infrastructure: 4.0,
        placements: 4.0, totalReviews: 1345 }
    },
    {
      id: 25, name: "Thapar University", fullName: "Thapar Institute of Engineering and Technology",
      location: "Patiala", state: "Punjab",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=200&fit=crop",
      rank: 25, rating: 4.0, type: "Private",
      courses: { btech: 18, mtech: 30, total: 92 },
      fees: { firstYear: "₹3,25,000", hostel: "₹95,000", total: "₹13,00,000", duration: "4 Years" },
      placements: { average: "₹8 LPA", highest: "₹42 LPA", median: "₹7 LPA", placementRate: "79%",
        topRecruiters: ["Amazon", "Microsoft", "Infosys", "TCS", "Wipro"] },
      facilities: { hostel: "Good facilities", library: "2 lakh books", sports: "Sports facilities",
        labs: "Modern labs", wifi: "High-speed", cafeteria: "Multiple options" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 60% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 720, mode: "Full Time" },
      reviews: { overall: 4.0, academics: 4.1, accommodation: 4.0, faculty: 4.0, infrastructure: 4.1,
        placements: 3.9, totalReviews: 1654 }
    },
    {
      id: 26, name: "BIT Mesra", fullName: "Birla Institute of Technology Mesra",
      location: "Ranchi", state: "Jharkhand",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=200&fit=crop",
      rank: 26, rating: 4.0, type: "Private",
      courses: { btech: 16, mtech: 28, total: 84 },
      fees: { firstYear: "₹3,52,000", hostel: "₹85,000", total: "₹14,08,000", duration: "4 Years" },
      placements: { average: "₹7.5 LPA", highest: "₹38 LPA", median: "₹6.8 LPA", placementRate: "77%",
        topRecruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture"] },
      facilities: { hostel: "Good hostels", library: "1.9 lakh books", sports: "Sports facilities",
        labs: "Standard labs", wifi: "Campus WiFi", cafeteria: "Multiple canteens" },
      eligibility: { exam: "JEE Main", cutoff: "10+2 with 60% + JEE Main" },
      generalDetails: { duration: "4 Years", courseOffered: "Full Time", totalSeats: 650, mode: "Full Time" },
      reviews: { overall: 4.0, academics: 4.1, accommodation: 3.9, faculty: 4.0, infrastructure: 4.0,
        placements: 3.8, totalReviews: 1456 }
    }
  ];

  toggleDropdown(index: number): void {
    this.showDropdown = this.showDropdown === index ? null : index;
    this.showCourseDropdown = null;
    this.searchTerm = '';
  }

  toggleCourseDropdown(index: number): void {
    this.showCourseDropdown = this.showCourseDropdown === index ? null : index;
    this.showDropdown = null;
    this.courseSearchTerm = '';
  }

  selectCollege(college: College, index: number): void {
    this.selectedColleges[index] = college;
    this.showDropdown = null;
    this.searchTerm = '';
  }

  selectCourse(course: string, index: number): void {
    this.selectedCourses[index] = course;
    this.showCourseDropdown = null;
    this.courseSearchTerm = '';
  }

  removeCollege(index: number): void {
    this.selectedColleges[index] = null;
    this.selectedCourses[index] = null;
  }

  getFilteredColleges(): College[] {
    const selected = this.selectedColleges.filter(c => c !== null).map(c => c!.id);
    let filtered = this.availableColleges.filter(c => !selected.includes(c.id));
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(term) || 
        c.location.toLowerCase().includes(term) ||
        c.state.toLowerCase().includes(term)
      );
    }
    return filtered;
  }

  getFilteredCourses(): string[] {
    if (this.courseSearchTerm) {
      const term = this.courseSearchTerm.toLowerCase();
      return this.availableCourses.filter(c => c.toLowerCase().includes(term));
    }
    return this.availableCourses;
  }

  canCompare(): boolean {
    const selectedCount = this.selectedColleges.filter(c => c !== null).length;
    const selectedCourseCount = this.selectedCourses.filter(c => c !== null).length;
    return selectedCount >= 2 && selectedCount === selectedCourseCount;
  }

  compareNow(): void {
    if (this.canCompare()) {
      this.showComparison = true;
    }
  }

  backToSelection(): void {
    this.showComparison = false;
    this.activeTab = 'course';
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < Math.floor(rating) ? 1 : 0);
  }

  getColspan(): number {
    return this.selectedColleges.filter(c => c !== null).length + 1;
  }
  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  }
}