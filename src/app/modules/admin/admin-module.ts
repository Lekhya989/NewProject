import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminDashboard } from './features/admin-dashboard/admin-dashboard';
import { AdminRoutingModule } from './admin-routing-module';
import { TimeSlots } from './features/time-slots/time-slots';
import { ReactiveFormsModule } from '@angular/forms';
import { PageHeader } from '../../common/components/page-header/page-header';
import { PageSidenav } from '../../common/components/page-side-nav/page-side-nav';
import { PageFooter } from '../../common/components/page-footer/page-footer';
import { PageNotFound } from '../../common/components/page-not-found/page-not-found';
import { BookingList } from './features/booking-List/booking-list';
import { BookingConfirmation } from './features/booking-confirmation/booking-confirmation';
import { UpcomingBookings } from '../../common/components/upcoming-bookings/upcoming-bookings';
import { AdminLayout } from './shared/components/admin-layout/admin-layout';
import { Taxpros } from './features/taxpros/taxpros';

@NgModule({
  declarations: [
    AdminDashboard,
    TimeSlots,
    BookingList,
    BookingConfirmation,
    AdminLayout,
    Taxpros
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    PageHeader,
    PageFooter,
    PageSidenav,
    PageNotFound,
    ReactiveFormsModule,
    UpcomingBookings
  ],
})
export class AdminModule { }
