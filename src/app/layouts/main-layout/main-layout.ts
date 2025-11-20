import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';
import { Topcourses } from '../../topcourses/topcourses';
import { Topcoursedetail } from "../../topcoursedetail/topcoursedetail";
// REMOVE: import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],  // REMOVED Sidebar
  templateUrl: './main-layout.html'
})
export class MainLayout {}