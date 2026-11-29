import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MachineryComponent } from './machinery.component';

/* ------------------------------------------------------------------ */
/* MachineryComponent unit tests                                       */
/* ------------------------------------------------------------------ */
describe('MachineryComponent', () => {
  let component: MachineryComponent;
  let fixture: ComponentFixture<MachineryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MachineryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MachineryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Highlights array should contain exactly 3 items */
  it('should have 3 equipment highlights', () => {
    expect(component.highlights.length).toBe(3);
  });

  /* Machinery grid should be present in the DOM */
  it('should render the machinery grid', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.machinery-grid')).toBeTruthy();
  });
});
