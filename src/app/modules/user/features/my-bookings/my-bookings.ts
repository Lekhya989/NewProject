// src/app/components/my-bookings/my-bookings.ts
import { Component, OnInit } from '@angular/core';
import { BookingDetailsDto } from '../../../../common/dtos/booking-details';
import { UserService } from '../../../../common/Services/User.service';


@Component({
  selector: 'my-bookings',
  templateUrl: './my-bookings.html',
  styleUrls: ['./my-bookings.css'],
  standalone:false
})
export class MyBookings implements OnInit {
  bookings: BookingDetailsDto[] = [];
  page = 1;
  pageSize = 5;
  totalItems = 0;
  resultData:any;
  constructor(private UserService: UserService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.UserService.getMyBookings().subscribe({
      next: (data: any) => {
        this.bookings = data.result.data;
        this.resultData=data.result.data;
        // Optional: If your API returns totalCount, update totalItems here
         this.totalItems = data.result.totalCount;
        console.log('User bookings loaded:', this.bookings);
      },
      error: () => {
        console.error('Failed to fetch user bookings');
      }
    });
  }

  onPageChange(page: number): void {
    this.page = page;
    this.loadBookings();
  }

  cancelBooking(bookingId: number): void {
  if (confirm('Are you sure you want to cancel this booking?')) {
    this.UserService.cancelBooking(bookingId).subscribe({
      next: () => {
        this.bookings = this.bookings.filter(b => b.id !== bookingId);
        this.resultData = this.resultData.filter((b: BookingDetailsDto) => b.id !== bookingId);
        this.totalItems--;
        console.log(`Booking ${bookingId} cancelled`);
      },
      error: () => {
        console.error('Failed to cancel booking');
      }
    });
  }
}

}
