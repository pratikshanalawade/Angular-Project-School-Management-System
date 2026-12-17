import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  constructor(private authService:Auth, private router:Router) {}
  logOut(){
    this.authService.logout();
    this.router.navigate(['/login'])

  }
    isLoggedIn(){
      return this.authService.isLoggedIn()
    }
  

}
