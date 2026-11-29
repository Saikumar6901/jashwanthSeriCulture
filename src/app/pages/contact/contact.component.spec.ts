import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';

/* ------------------------------------------------------------------ */
/* ContactComponent unit tests                                         */
/* ------------------------------------------------------------------ */
describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Contact grid should be present in the DOM */
  it('should render the contact grid', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.contact-grid')).toBeTruthy();
  });

  /* Google Maps iframe should be present in the DOM */
  it('should render the map iframe', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('iframe')).toBeTruthy();
  });
});
