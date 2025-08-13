// src/app/components/booking-confirmation/booking-confirmation.ts
import { Component, OnInit } from '@angular/core';
import { BookingDetailsDto } from '../../../../common/dtos/booking-details';
import { AdminService } from '../../../../common/Services/Admin.service';

@Component({
  selector: 'booking-confirmations',
  standalone:false,
  templateUrl: './booking-confirmation.html',
  styleUrls: ['./booking-confirmation.css']
})
export class BookingConfirmation implements OnInit {
  bookings: BookingDetailsDto[] = [];

  constructor(private AdminService: AdminService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  // booking-confirmation.ts
loadBookings(): void {
  this.AdminService.getPendingBookings().subscribe({
    next: (data) => {
      this.bookings = data; 
      console.log('Bookings loaded:', this.bookings); 
    },
    error: () => {
      console.error('Failed to load pending bookings');
    }
  });
}


  approveBooking(id: number): void {
    this.AdminService.approveBooking(id).subscribe({
      next: () => {
        const booking = this.bookings.find(b => b.id === id);
        if (booking) {
          booking.isApproved = true;
        }
        console.log(`Booking ID ${id} approved`);
        this.loadBookings();
      },
      error: () => {
        console.warn('Approval failed or already approved');
      }
    });
  }

  // cancelBooking(id: number): void {
  //   this.AdminService.cancelBooking(id).subscribe({
  //     next: () => {
  //       this.bookings = this.bookings.filter(b => b.id !== id);
  //       console.log(`Booking ID ${id} cancelled`);
  //     },
  //     error: () => {
  //       console.error('Failed to cancel booking');
  //     }
  //   });
  // }
}
