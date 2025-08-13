import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserBookings } from './booking-list';

describe('UserBookings', () => {
  let component: UserBookings;
  let fixture: ComponentFixture<UserBookings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserBookings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserBookings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
