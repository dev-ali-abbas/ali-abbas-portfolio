// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-experience',
//   imports: [],
//   templateUrl: './experience.html',
//   styleUrl: './experience.scss',
// })
// export class Experience {}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {

  experiences = [
    {
      company: 'RMgX Technologies',
      designation: 'Senior Software Engineer',
      duration: 'Apr 2023 - Present',
      points: [
        'Developed scalable shipment tracking and logistics applications.',
        'Built reusable Angular components and enterprise modules.',
        'Implemented complex business workflows and onboarding systems.',
        'Worked extensively with Angular, RxJS, TypeScript and Angular Material.',
        'Optimized performance and improved user experience.'
      ]
    },
    {
      company: 'Oodles Technologies',
      designation: 'Software Engineer',
      duration: 'Apr 2021 - Apr 2023',
      points: [
        'Developed OTT and Driver Planning applications.',
        'Worked with Angular, PrimeNG, Bootstrap and JavaScript.',
        'Built responsive and reusable UI components.',
        'Integrated APIs and optimized application performance.'
      ]
    }
  ];

}
