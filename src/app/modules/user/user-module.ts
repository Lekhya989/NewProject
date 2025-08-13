import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing-module';
import { MyBookings } from './features/my-bookings/my-bookings';
import { SlotSelection } from './features/slot-selection/slot-selection';
import { Userdashboard } from './features/user-dashboard/user-dashboard';
import { PageFooter } from '../../common/components/page-footer/page-footer';
import { PageHeader } from '../../common/components/page-header/page-header';
import { PageSidenav } from '../../common/components/page-side-nav/page-side-nav';
import { PageNotFound } from '../../common/components/page-not-found/page-not-found';
import { ReactiveFormsModule } from '@angular/forms';
import { UpcomingBookings } from '../../common/components/upcoming-bookings/upcoming-bookings';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [
    
    SlotSelection,
    Userdashboard,
    MyBookings
   
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    PageHeader,
    PageFooter,
    PageSidenav,
    ReactiveFormsModule,
    UpcomingBookings,
    NgbPaginationModule
]
})
export class UserModule { }
