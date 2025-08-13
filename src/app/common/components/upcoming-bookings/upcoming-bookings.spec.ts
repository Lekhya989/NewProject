import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Upcomingbookings } from './upcoming-bookings';

describe('Upcomingbookings', () => {
  let component: Upcomingbookings;
  let fixture: ComponentFixture<Upcomingbookings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Upcomingbookings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Upcomingbookings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
