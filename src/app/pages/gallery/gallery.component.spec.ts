import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GalleryComponent } from './gallery.component';

/* ------------------------------------------------------------------ */
/* GalleryComponent unit tests                                         */
/* ------------------------------------------------------------------ */
describe('GalleryComponent', () => {
  let component: GalleryComponent;
  let fixture: ComponentFixture<GalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GalleryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /* Component should instantiate without errors */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* Gallery items array should contain exactly 6 items */
  it('should have 6 gallery items', () => {
    expect(component.galleryItems.length).toBe(6);
  });

  /* Gallery grid should be present in the DOM */
  it('should render the gallery grid', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.gallery-grid')).toBeTruthy();
  });
});
