// import { CommonModule } from '@angular/common';
// import { AfterViewInit, Component } from '@angular/core';
// import Typed from 'typed.js';

// @Component({
//   selector: 'app-portfolio',
//   imports: [CommonModule],
//   templateUrl: './portfolio.html',
//   styleUrl: './portfolio.scss',
// })
// export class Portfolio implements AfterViewInit{
  
//   codeSnippet = `
// const aliAbbas = {
//   role: 'Senior Software Engineer',
//   experience: '5+ Years',
//   skills: [
//     'Angular',
//     'TypeScript',
//     'RxJS',
//     'NgRx'
//   ]
// }
// `;

//    ngAfterViewInit(): void {

//     new Typed('#typed', {
//       strings: [
//         'Angular Developer',
//         'Senior Software Engineer',
//         'Frontend Architect',
//         'NgRx Enthusiast'
//       ],
//       typeSpeed: 60,
//       backSpeed: 40,
//       loop: true
//     });

//   }
// }

import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { Stats } from '../../shared/components/stats/stats';
import { About } from '../../shared/components/about/about';
import { Experience } from '../../shared/components/experience/experience';
import { Skills } from '../../shared/components/skills/skills';
import { Projects } from '../../shared/components/projects/projects';
import { Contact } from '../../shared/components/contact/contact';
import { Footer } from '../../shared/components/footer/footer';
// import AOS from 'aos';
// import 'aos/dist/aos.css';


@Component({
  selector: 'app-portfolio',
  imports: [CommonModule, Stats, About, Experience, Skills, Projects, Contact, Footer],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio implements AfterViewInit {
  
  isMenuOpen = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  async ngAfterViewInit(): Promise<void> {
    if (isPlatformBrowser(this.platformId)) {
      const Typed = (await import('typed.js')).default;

      new Typed('#typed', {
        strings: [
          'Angular Developer',
          'Senior Software Engineer',
          'Frontend Architect',
          'NgRx Enthusiast'
        ],
        typeSpeed: 60,
        backSpeed: 40,
        loop: true
      });
    }
  }

  scrollToSection(sectionId: string): void {
  this.isMenuOpen = false;

  document.getElementById(sectionId)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

  

}