import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Userdashboard } from './features/user-dashboard/user-dashboard';
import { MyBookings } from './features/my-bookings/my-bookings';
import { SlotSelection } from './features/slot-selection/slot-selection';
import { UserLayout } from './shared/components/user-layout/user-layout';
import { UpcomingBookings } from '../../common/components/upcoming-bookings/upcoming-bookings';
import { authGuard } from '../../common/guards/auth-guard';

const routes: Routes = [
  
  {
    path: '',
    component: UserLayout,
    canActivate: [authGuard], 
    data: { userType: ['USER'] },
    children: [
      { path: 'userdashboard', component: Userdashboard },
      { path: 'mybookings', component: MyBookings },
      { path: 'slotselection', component: SlotSelection },
      {path:'upcomingbookings', component:UpcomingBookings}

    ],
  },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
