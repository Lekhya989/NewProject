import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-header',
  imports:[],
  standalone:true,
  templateUrl: './page-header.html',
  styleUrl: './page-header.css'
})
export class PageHeader {
dashboardTitle: string = '';
  role: any=localStorage.getItem("userType");
  constructor(private router: Router){

  }

  setDashboardTitle(): void {
    if (this.role === 'ADMIN') {
      this.dashboardTitle = 'Admin Dashboard';
    } else {
      this.dashboardTitle = 'User Dashboard';
    }
  }

  logout(){
    this.router.navigateByUrl("");
    

  }

}
