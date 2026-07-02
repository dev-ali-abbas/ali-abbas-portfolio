import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
   email = 'ali.abbas@email.com';
  location = 'Delhi / Noida, India';

  linkedIn =
    'https://linkedin.com/in/ali-abbas-586515239';

  github =
    'https://github.com/dev-ali-abbas';
}
