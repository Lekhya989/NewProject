import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageFooter } from '../../../../common/components/page-footer/page-footer';
import { PageHeader } from '../../../../common/components/page-header/page-header';
import { PageSidenav } from '../../../../common/components/page-side-nav/page-side-nav';
import { PageNotFound } from '../../../../common/components/page-not-found/page-not-found';
import { AppRoutingModule } from '../../../../app-routing-module';



@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboard {

}
