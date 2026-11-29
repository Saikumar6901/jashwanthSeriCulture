import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ProductsComponent } from './products.component';

/* ------------------------------------------------------------------ */
/* ProductsComponent unit tests                                        */
/* ------------------------------------------------------------------ */
describe('ProductsComponent', () => {
  let component: ProductsComponent;
  let fixture: ComponentFixture<ProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Products array should contain exactly 3 items */
  it('should have 3 products', () => {
    expect(component.products.length).toBe(3);
  });

  /* whatsapp() should return a valid wa.me URL containing the product name */
  it('should generate a whatsapp URL with the product name', () => {
    const url = component.whatsapp('Raw Silk');
    expect(url).toContain('wa.me');
    expect(url).toContain('Raw%20Silk');
  });
});
