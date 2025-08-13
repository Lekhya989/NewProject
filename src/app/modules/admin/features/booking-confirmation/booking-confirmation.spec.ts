import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingConfirmations } from './booking-confirmation';

describe('BookingConfirmation', () => {
  let component: BookingConfirmations;
  let fixture: ComponentFixture<BookingConfirmations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BookingConfirmations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingConfirmations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
