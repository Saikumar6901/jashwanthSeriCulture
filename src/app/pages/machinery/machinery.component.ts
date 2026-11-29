import { Component } from '@angular/core';

/* ------------------------------------------------------------------ */
/* MachineryComponent                                                   */
/* Showcases the automatic silk reeling equipment and its highlights  */
/* ------------------------------------------------------------------ */
@Component({
  selector: 'app-machinery',
  standalone: true,
  templateUrl: './machinery.component.html',
  styleUrl: './machinery.component.scss',
})
export class MachineryComponent {
  /* Equipment highlight cards shown alongside the machine image */
  readonly highlights = [
    { number: '01', title: 'Automatic operation', text: 'A streamlined reeling workflow.' },
    { number: '02', title: 'Production consistency', text: 'Designed for repeatable output.' },
    { number: '03', title: 'Dedicated workspace', text: 'A setup focused on process and care.' },
  ];
}
