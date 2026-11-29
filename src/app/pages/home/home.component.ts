import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/* ------------------------------------------------------------------ */
/* HomeComponent                                                        */
/* Displays the landing page with a hero section and feature highlights */
/* ------------------------------------------------------------------ */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  /* Feature cards shown in the intro section */
  readonly features = [
    { number: '01', title: 'Quality-first', text: 'Care at every stage' },
    { number: '02', title: 'Modern process', text: 'Automatic reeling setup' },
    { number: '03', title: 'Reliable supply', text: 'Built for business needs' },
  ];
}
