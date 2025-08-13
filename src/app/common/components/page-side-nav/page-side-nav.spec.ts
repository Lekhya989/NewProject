import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageSidenav } from './page-side-nav';


describe('PageSideNav', () => {
  let component: PageSidenav;
  let fixture: ComponentFixture<PageSidenav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageSidenav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageSidenav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
