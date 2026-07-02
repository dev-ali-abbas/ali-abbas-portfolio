import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})


// interface Project {
//   title: string;
//   role: string;
//   description: string;
//   technologies: string[];
//   achievements: string[];
// }
export class Projects {

  projects = [
    {
      title: 'Logistics & Shipment Tracking Platform',
      role: 'Senior Software Engineer',
      description:
        'Enterprise logistics platform enabling shipment management, tracking, onboarding and eCommerce integrations.',

      technologies: [
        'Angular',
        'TypeScript',
        'RxJS',
        'Angular Material',
        'Highcharts'
      ],

      achievements: [
        'Built real-time shipment tracking module from scratch.',
        'Developed dashboard analytics and reporting features.',
        'Improved onboarding and eCommerce workflows.',
        'Created reusable enterprise-grade Angular components.'
      ]
    },

    {
      title: 'OTT Streaming Platform',
      role: 'Software Engineer',
      description:
        'Video streaming platform focused on content delivery, subscription management and user engagement.',

      technologies: [
        'Angular',
        'PrimeNG',
        'Bootstrap',
        'TypeScript'
      ],

      achievements: [
        'Developed responsive streaming platform UI.',
        'Implemented reusable PrimeNG components.',
        'Integrated backend APIs and user workflows.',
        'Improved application responsiveness.'
      ]
    },

    {
      title: 'Driver Planning & Route Optimization System',
      role: 'Software Engineer',
      description:
        'Planning platform helping transportation teams manage drivers, routes and scheduling operations.',

      technologies: [
        'Angular',
        'JavaScript',
        'PrimeNG',
        'Calendar Integration'
      ],

      achievements: [
        'Developed scheduling and planning modules.',
        'Integrated calendar-based workflows.',
        'Enhanced route management experience.',
        'Delivered responsive enterprise UI.'
      ]
    }
  ];

}
