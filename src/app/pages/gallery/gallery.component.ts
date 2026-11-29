import { Component } from '@angular/core';

/* ------------------------------------------------------------------ */
/* GalleryComponent                                                     */
/* Displays a grid of image placeholders for the production unit      */
/* ------------------------------------------------------------------ */
@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  /* Gallery item labels — replace each with a real photograph */
  readonly galleryItems = [
    'PRODUCTION UNIT',
    'AUTOMATIC MACHINE',
    'SILK THREAD',
    'COCOON PREPARATION',
    'OUR TEAM',
    'QUALITY CHECK',
  ];
}
