import { Component } from '@angular/core';

/* ------------------------------------------------------------------ */
/* ProcessComponent                                                     */
/* Displays the 5-step silk production process with a detail section  */
/* ------------------------------------------------------------------ */
@Component({
  selector: 'app-process',
  standalone: true,
  templateUrl: './process.component.html',
  styleUrl: './process.component.scss',
})
export class ProcessComponent {
  /* Ordered production steps — rendered as a horizontal flow with arrows */
  readonly steps = [
    { number: '01', title: 'Cocoon selection', text: 'Careful selection and preparation of cocoons.' },
    { number: '02', title: 'Softening', text: 'Cocoons are prepared for the reeling process.' },
    { number: '03', title: 'Automatic reeling', text: 'Silk filaments are reeled using modern machinery.' },
    { number: '04', title: 'Yarn collection', text: 'Threads are gathered and prepared for handling.' },
    { number: '05', title: 'Quality check', text: 'Output is checked before dispatch.' },
  ];
}
