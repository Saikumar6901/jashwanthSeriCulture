import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="home-hero">
      <div class="hero-copy">
        <p class="eyebrow">MODERN SERICULTURE • QUALITY SILK</p>
        <h1>From cocoon<br />to beautiful<br /><span>silk thread.</span></h1>
        <p class="lead">Quality silk production powered by care, craft and modern automatic reeling technology.</p>
        <div class="actions"><a class="button" routerLink="/products">Explore Products</a><a class="button outline" routerLink="/contact">Contact Us</a></div>
      </div>
      <div class="hero-art"><div class="image-card tall"><span class="image-label">IMAGE</span><div><strong>AUTOMATIC REELING</strong><small>Replace with your machine photograph</small></div></div></div>
    </section>
    <section class="home-intro section">
      <div><p class="eyebrow">THE ART OF SILK, REFINED BY TECHNOLOGY</p><h2>A thoughtful approach to every thread.</h2><p class="lead">We combine skilled handling with modern machinery to create consistent silk output for businesses and textile partners.</p></div>
      <div class="feature-grid compact">
        @for (item of features; track item.number) { <article class="info-card"><b>{{ item.number }}</b><h3>{{ item.title }}</h3><p>{{ item.text }}</p></article> }
      </div>
    </section>
  `,
})
export class HomeComponent {
  readonly features = [
    { number: '01', title: 'Quality-first', text: 'Care at every stage' },
    { number: '02', title: 'Modern process', text: 'Automatic reeling setup' },
    { number: '03', title: 'Reliable supply', text: 'Built for business needs' },
  ];
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section about-top">
      <div class="page-copy"><p class="eyebrow">ABOUT JASHWANTH</p><h1>Rooted in silk.</h1><h2 class="gold-heading">Driven by better technology.</h2><p class="lead">We are a sericulture and silk production unit focused on careful processing, dependable quality and long-term relationships with our customers.</p><a class="button" routerLink="/contact">Talk to Us</a></div>
      <div class="image-card wide"><span class="image-label">IMAGE</span><div><strong>OUR PRODUCTION UNIT</strong><small>Replace with a real business photograph</small></div></div>
    </section>
    <section class="section values-section"><p class="eyebrow">WHAT WE STAND FOR</p><div class="feature-grid">
      @for (item of values; track item.number) { <article class="info-card large"><b>{{ item.number }}</b><h3>{{ item.title }}</h3><p>{{ item.text }}</p></article> }
    </div></section>
  `,
})
export class AboutComponent {
  readonly values = [
    { number: '01', title: 'Quality', text: 'Consistent attention to the quality of every batch.' },
    { number: '02', title: 'Technology', text: 'Modern automatic machinery supports our process.' },
    { number: '03', title: 'Trust', text: 'Clear communication and dependable service.' },
  ];
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section page-heading">
      <p class="eyebrow">PRODUCTS & PRICING</p><h1>Made for makers.</h1><p class="lead">Quality materials for your next creation.</p>
      <div class="product-grid">
        @for (product of products; track product.name) {
          <article class="product-card">
            <div class="image-card product-image"><span class="image-label">IMAGE</span><div><strong>{{ product.name }}</strong><small>PRODUCT IMAGE PLACEHOLDER</small></div></div>
            <div class="product-copy"><h2>{{ product.name }}</h2><p>{{ product.description }}</p><a routerLink="/contact">Contact for price</a><a class="enquire" [href]="whatsapp(product.name)" target="_blank" rel="noopener">ENQUIRE</a></div>
          </article>
        }
      </div>
      <div class="product-note"><p>Prices may vary by quality, quantity and market conditions.</p><a class="button" routerLink="/contact">Request a Quote</a></div>
    </section>
  `,
})
export class ProductsComponent {
  readonly products = [
    { name: 'Raw Silk', description: 'Processed silk thread for textile and manufacturing use.' },
    { name: 'Silk Yarn', description: 'Silk yarn options for weaving and downstream production.' },
    { name: 'Silk Cocoons', description: 'Cocoons sourced and handled with care, subject to availability.' },
  ];
  whatsapp(product: string): string {
    return `https://wa.me/919876543210?text=${encodeURIComponent(`Hello Jashwanth Silk Extraction, I would like to enquire about ${product}.`)}`;
  }
}

@Component({
  selector: 'app-process',
  standalone: true,
  template: `
    <section class="section page-heading">
      <p class="eyebrow">OUR PROCESS</p><h1>Every stage matters.</h1><p class="lead">Careful handling and process control help deliver consistent output.</p>
      <div class="process-grid">
        @for (step of steps; track step.number; let last = $last) { <article class="process-card"><b>{{ step.number }}</b><h3>{{ step.title }}</h3><p>{{ step.text }}</p></article>@if (!last) { <span class="arrow">→</span> } }
      </div>
      <div class="split-detail"><div class="image-card process-image"><span class="image-label">IMAGE</span><div><strong>PROCESS PHOTOGRAPH</strong><small>Replace with actual production image</small></div></div><div><h2>A modern setup, guided by experience.</h2><p class="lead">Our automatic reeling equipment supports a more streamlined production workflow while our team focuses on quality at every step.</p></div></div>
    </section>
  `,
})
export class ProcessComponent {
  readonly steps = [
    { number: '01', title: 'Cocoon selection', text: 'Careful selection and preparation of cocoons.' },
    { number: '02', title: 'Softening', text: 'Cocoons are prepared for the reeling process.' },
    { number: '03', title: 'Automatic reeling', text: 'Silk filaments are reeled using modern machinery.' },
    { number: '04', title: 'Yarn collection', text: 'Threads are gathered and prepared for handling.' },
    { number: '05', title: 'Quality check', text: 'Output is checked before dispatch.' },
  ];
}

@Component({
  selector: 'app-machinery',
  standalone: true,
  template: `
    <section class="section page-heading">
      <p class="eyebrow">OUR MACHINERY</p><h1>Technology in motion.</h1><p class="lead">An automatic silk reeling setup designed to support efficient production.</p>
      <div class="machinery-grid">
        <div class="image-card machine-image"><span class="image-label">IMAGE</span><div><strong>AUTOMATIC SILK REELING MACHINE</strong><small>Primary machinery photograph</small></div></div>
        <article class="equipment-card"><p class="eyebrow">EQUIPMENT HIGHLIGHTS</p>@for (item of highlights; track item.number) { <div class="equipment-row"><b>{{ item.number }}</b><div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div></div> }</article>
      </div>
      <p class="image-note">Replace all image placeholders with actual machine, workspace and team photographs.</p>
    </section>
  `,
})
export class MachineryComponent {
  readonly highlights = [
    { number: '01', title: 'Automatic operation', text: 'A streamlined reeling workflow.' },
    { number: '02', title: 'Production consistency', text: 'Designed for repeatable output.' },
    { number: '03', title: 'Dedicated workspace', text: 'A setup focused on process and care.' },
  ];
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  template: `
    <section class="section page-heading">
      <p class="eyebrow">GALLERY</p><h1>Inside our silk unit.</h1><p class="lead">Explore moments from our workspace and manufacturing process.</p>
      <div class="gallery-grid">@for (item of galleryItems; track item) { <figure class="image-card gallery-card"><span class="image-label">IMAGE</span><figcaption><strong>{{ item }}</strong><small>ADD PHOTO</small></figcaption></figure> }</div>
    </section>
  `,
})
export class GalleryComponent {
  readonly galleryItems = ['PRODUCTION UNIT', 'AUTOMATIC MACHINE', 'SILK THREAD', 'COCOON PREPARATION', 'OUR TEAM', 'QUALITY CHECK'];
}

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <section class="section page-heading contact-page">
      <p class="eyebrow">CONTACT US</p><h1>Let's talk silk.</h1><p class="lead">Call or message us for product details, availability and pricing.</p>
      <div class="contact-grid">
        <article class="contact-card">
          <p class="eyebrow">BUSINESS CONTACT</p><h2>+91 98765 43210</h2><p>Primary business number</p>
          <div class="actions"><a class="button" href="tel:+919876543210">Call Now</a><a class="button outline" href="https://wa.me/919876543210?text=Hello%20Jashwanth%20Silk%20Extraction%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener">WhatsApp Enquiry</a></div>
          <hr /><p class="eyebrow">BUSINESS ADDRESS</p><h3>IT Tower, Nalgonda</h3><p>Nalgonda, Telangana – 508001</p><p class="eyebrow hours">WORKING HOURS</p><p class="dark">Monday – Saturday | 9:00 AM – 6:00 PM</p>
        </article>
        <div class="map-wrap"><iframe title="IT Tower, Nalgonda location" src="https://www.google.com/maps?q=IT%20Tower%2C%20Nalgonda%2C%20Telangana%20508001&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      </div>
      <p class="contact-note">Prefer a direct conversation? Use the Call Now or WhatsApp buttons above.</p>
    </section>
  `,
})
export class ContactComponent {}
