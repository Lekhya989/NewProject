import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboard } from './features/admin-dashboard/admin-dashboard';
import { TimeSlots } from './features/time-slots/time-slots';
import { Taxpros } from './features/taxpros/taxpros';
import { BookingList } from './features/booking-List/booking-list';
import { BookingConfirmation} from './features/booking-confirmation/booking-confirmation';
import { AdminLayout } from './shared/components/admin-layout/admin-layout';
import { UpcomingBookings } from '../../common/components/upcoming-bookings/upcoming-bookings';
import { authGuard } from '../../common/guards/auth-guard';

const routes: Routes = [
  {
  path: '',
    component: AdminLayout, 
    canActivate: [authGuard],
    data: { userType: ['ADMIN'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboard },
      { path: 'timeslot', component: TimeSlots },
      { path: 'taxpros', component: Taxpros },
      { path: 'userbookings', component: BookingList },
      { path: 'bookingconfirmation', component: BookingConfirmation },
      {path:'upcomingbookings', component:UpcomingBookings}
     
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
