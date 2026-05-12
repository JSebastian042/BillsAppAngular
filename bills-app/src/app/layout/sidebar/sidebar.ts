import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  private router = inject(Router);

  logout() {
  localStorage.removeItem('token'); 
  this.router.navigate(['/login']);
}

  goTo(path: string) {
    this.router.navigate([path]);
  }
}