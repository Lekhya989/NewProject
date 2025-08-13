import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface NavigationItem {
  value: string;
  link: string;
  isActive: boolean;
  roles: string[];
}

@Component({
  selector: 'page-sidenav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './page-side-nav.html',
  styleUrls: ['./page-side-nav.css']
})
export class PageSidenav implements OnInit {
  panelName: string = '';
  navItems: NavigationItem[] = [];
  filteredNavItems: NavigationItem[] = [];

  // Set your role manually here for testing. Use 'ADMIN' or 'USER'
  //role: string = 'ADMIN';  // Change this as needed
  role:any=localStorage.getItem('userType');

  constructor() {
    this.navItems = [
      { value: 'Time Slots', link: 'admin/timeslot', isActive: true, roles: ['ADMIN'] },
      { value: 'My Bookings', link: 'user/mybookings', isActive: true, roles: ['USER'] },
      { value: 'Slot Selection', link: 'user/slotselection', isActive: true, roles: ['USER'] },
      { value: 'Manage Tax Pros', link: 'admin/taxpros', isActive: true, roles: ['ADMIN'] },
      { value: 'User Bookings', link: 'admin/userbookings', isActive: true, roles: ['ADMIN'] },
      { value: 'Booking Confirmation', link: 'admin/bookingconfirmation', isActive: true, roles: ['ADMIN'] },
      { value: 'Upcoming Bookings', link: 'admin/upcomingbookings', isActive: true, roles: ['ADMIN'] },
      { value: 'Upcoming Bookings', link: 'user/upcomingbookings', isActive: true, roles: ['USER'] },
    ];
  }

  ngOnInit(): void {
    // const decoded: any = jwtDecode();
    //   const role = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    this.panelName = this.role === 'ADMIN' ? 'Admin Panel' : 'User Panel';
    this.filteredNavItems = this.navItems.filter(item => item.roles.includes(this.role));
  }

  logout() {
    localStorage.removeItem('token');
    location.href = '/login';
  }
}
