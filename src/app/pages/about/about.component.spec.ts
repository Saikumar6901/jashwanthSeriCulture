import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AboutComponent } from './about.component';

/* ------------------------------------------------------------------ */
/* AboutComponent unit tests                                           */
/* ------------------------------------------------------------------ */
describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Values array should contain exactly 3 items */
  it('should have 3 value items', () => {
    expect(component.values.length).toBe(3);
  });

  /* Values section should be present in the DOM */
  it('should render the values section', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.values-section')).toBeTruthy();
  });
});
