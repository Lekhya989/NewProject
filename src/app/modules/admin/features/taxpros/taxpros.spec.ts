import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Taxpros } from './taxpros';
describe('ManageTaxPros', () => {
  let component: Taxpros;
  let fixture: ComponentFixture<Taxpros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Taxpros]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Taxpros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

