import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HomeComponent } from './home.component';

/* ------------------------------------------------------------------ */
/* HomeComponent unit tests                                            */
/* ------------------------------------------------------------------ */
describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Features array should contain exactly 3 items */
  it('should have 3 feature items', () => {
    expect(component.features.length).toBe(3);
  });

  /* Hero section should be present in the DOM */
  it('should render the hero section', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.home-hero')).toBeTruthy();
  });
});
