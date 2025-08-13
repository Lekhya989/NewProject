import { Component, OnInit } from '@angular/core';
import { PageHeader } from '../../../../../common/components/page-header/page-header';
import { PageFooter } from '../../../../../common/components/page-footer/page-footer';
import { PageSidenav } from '../../../../../common/components/page-side-nav/page-side-nav';
import { LocationStrategy } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: false,
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css'
})
export class AdminLayout implements OnInit{
  constructor(private location : LocationStrategy, private router:Router){

  }
  ngOnInit(): void {
    this.location.onPopState(()=>{
       localStorage.removeItem('accessToken')
      this.router.navigate(['/auth/login'])
    }
    
    );
  }



}
