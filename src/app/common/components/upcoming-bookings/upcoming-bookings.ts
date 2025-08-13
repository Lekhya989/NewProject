import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AdminService } from '../../Services/Admin.service';

@Component({
  selector: 'app-upcoming-bookings',
  templateUrl: './upcoming-bookings.html',
  styleUrls: ['./upcoming-bookings.css'],
  imports: [CommonModule],
})
export class UpcomingBookings implements OnInit {
  upcomingBookings: any[] = [];
  mode: 'admin' | 'user' = 'user';

  constructor(private route: ActivatedRoute, private AdminService: AdminService) {}

  ngOnInit(): void {
    this.mode = this.route.snapshot.data['mode'] || 'user';

    this.AdminService.getUpcomingBookings().subscribe({
      next: (res: any) => {
        const now = new Date();
        const bookings = res?.result ?? [];

        this.upcomingBookings = bookings
          .map((booking: any) => {
            const endTime = new Date(booking.endTime || booking.slot?.endTime);
            return {
              ...booking,
              endTime,
            };
          })
          .filter((booking: any) => booking.endTime > now);
      },
      error: (err) => {
        console.error('Failed to fetch upcoming bookings', err);
      }
    });
      

  }
}
