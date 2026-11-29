import { Routes } from '@angular/router';

/* Page component imports — each route maps to its own standalone component */
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProcessComponent } from './pages/process/process.component';
import { MachineryComponent } from './pages/machinery/machinery.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { ContactComponent } from './pages/contact/contact.component';

/* Application route definitions */
export const routes: Routes = [
  /* Home page — exact path match */
  { path: '', component: HomeComponent, title: 'Jashwanth Silk Extraction' },

  /* About page */
  { path: 'about', component: AboutComponent, title: 'Jashwanth Silk Extraction' },

  /* Products listing page */
  { path: 'products', component: ProductsComponent, title: 'Jashwanth Silk Extraction' },

  /* Production process page */
  { path: 'process', component: ProcessComponent, title: 'Jashwanth Silk Extraction' },

  /* Machinery showcase page */
  { path: 'machinery', component: MachineryComponent, title: 'Jashwanth Silk Extraction' },

  /* Photo gallery page */
  { path: 'gallery', component: GalleryComponent, title: 'Jashwanth Silk Extraction' },

  /* Contact details page */
  { path: 'contact', component: ContactComponent, title: 'Jashwanth Silk Extraction' },

  /* Wildcard — redirects any unknown path back to home */
  { path: '**', redirectTo: '' },
];
