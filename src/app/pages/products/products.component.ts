import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/* ------------------------------------------------------------------ */
/* ProductsComponent                                                    */
/* Lists available silk products with enquiry and contact links        */
/* ------------------------------------------------------------------ */
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  /* Product catalogue — each entry has a name and short description */
  readonly products = [
    { name: 'Raw Silk', description: 'Processed silk thread for textile and manufacturing use.' },
    { name: 'Silk Yarn', description: 'Silk yarn options for weaving and downstream production.' },
    { name: 'Silk Cocoons', description: 'Cocoons sourced and handled with care, subject to availability.' },
  ];

  /* Generates a pre-filled WhatsApp enquiry URL for a given product */
  whatsapp(product: string): string {
    return `https://wa.me/919876543210?text=${encodeURIComponent(
      `Hello Jashwanth Silk Extraction, I would like to enquire about ${product}.`
    )}`;
  }
}
