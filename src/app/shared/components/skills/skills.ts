import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {

  frontend = [
    'Angular',
    'React',
    'TypeScript',
    'JavaScript',
    'HTML5',
    'SCSS',
    'CSS3'
  ];

  stateManagement = [
    'NgRx',
    'RxJS',
    'Redux'
  ];

  uiLibraries = [
    'Angular Material',
    'PrimeNG',
    'Bootstrap'
  ];

  tools = [
    'Git',
    'GitHub',
    'Postman',
    'REST APIs',
    'Highcharts',
    'Chart.js'
  ];

}