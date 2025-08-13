import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-homepage',
  standalone: false,
  templateUrl: './homepage.html',
  styleUrl: './homepage.css'
})
export class Homepage {
constructor(private router:Router){}
goLogin()
{
  this.router.navigateByUrl('/auth/login');
}


}
