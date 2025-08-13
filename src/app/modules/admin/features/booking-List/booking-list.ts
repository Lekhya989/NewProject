import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { BookingDetailsDto } from '../../../../common/dtos/booking-details';
import { AdminService } from '../../../../common/Services/Admin.service';


@Component({
  selector: 'user-bookings',
  templateUrl: './booking-list.html',
  styleUrls: ['./booking-list.css'],
  standalone: false,
  
})
export class BookingList implements OnInit {
  bookings: BookingDetailsDto[] = [];
  displayedColumns: string[] = ['userName', 'taxProfessionalName', 'startTime', 'endTime', 'bookedOn'];

  constructor(private AdminService: AdminService) {}

 ngOnInit(): void {
  this.AdminService.getAllBookings().subscribe({
    next: (res:any) => {
      const list = res?.result ?? []; 

  this.bookings = list.map((b: BookingDetailsDto) => ({
  ...b,
  bookedOn: b.bookedOn ? new Date(b.bookedOn + 'Z') : null,  
  startTime: b.startTime ? new Date(b.startTime + 'Z') : null,
  endTime: b.endTime ? new Date(b.endTime + 'Z') : null
}));


    },
    error: () => console.error('Could not load bookings')
  });
}

}
