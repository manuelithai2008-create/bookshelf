import { Component, inject, HostListener } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { AuthService } from './services/auth';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

 
  private auth = inject(AuthService);
  private router = inject(Router);

 
  user = this.auth.getUser() || 'Usuario';


  showMenu = false;

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

 
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

 
  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    const clickedInside = (event.target as HTMLElement).closest('.user-section');

    if (!clickedInside) {
      this.showMenu = false;
    }
  }

}