import { LocationStrategy } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {ApiService} from '../../../../../common/Services/Auth.service'
import { Router } from '@angular/router';
@Component({
  selector: 'app-user-layout',
  standalone: false,
  templateUrl: './user-layout.html',
  styleUrl: './user-layout.css'
})
export class UserLayout implements OnInit{

  stateListener:any;
  constructor(private location:LocationStrategy, private router:Router ){}
  ngOnInit(): void {
    this.stateListener=this.location.onPopState(()=>{

    localStorage.removeItem('accessToken')
    this.router.navigate(['/auth/login'])

  })

  }
  
}
