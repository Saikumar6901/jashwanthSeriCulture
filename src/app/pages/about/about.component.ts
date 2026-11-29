import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/* ------------------------------------------------------------------ */
/* AboutComponent                                                       */
/* Displays the brand story, mission and core values                   */
/* ------------------------------------------------------------------ */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  /* Core value cards shown in the values section */
  readonly values = [
    { number: '01', title: 'Quality', text: 'Consistent attention to the quality of every batch.' },
    { number: '02', title: 'Technology', text: 'Modern automatic machinery supports our process.' },
    { number: '03', title: 'Trust', text: 'Clear communication and dependable service.' },
  ];
}
