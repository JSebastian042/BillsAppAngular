import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  
  private router = inject(Router);

  logout() {
    
    localStorage.removeItem('token');
    
   
    this.router.navigate(['/login']);
  }
}