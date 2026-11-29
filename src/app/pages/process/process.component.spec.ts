import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProcessComponent } from './process.component';

/* ------------------------------------------------------------------ */
/* ProcessComponent unit tests                                         */
/* ------------------------------------------------------------------ */
describe('ProcessComponent', () => {
  let component: ProcessComponent;
  let fixture: ComponentFixture<ProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Steps array should contain exactly 5 items */
  it('should have 5 process steps', () => {
    expect(component.steps.length).toBe(5);
  });

  /* Process grid should be present in the DOM */
  it('should render the process grid', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.process-grid')).toBeTruthy();
  });
});
