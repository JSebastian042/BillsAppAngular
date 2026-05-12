import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginPage {
  private router = inject(Router);

  username = '';
  password = '';
  errorMessage = ''; 

  onLogin() {
    this.errorMessage = ''; 
    const tieneMayuscula = /[A-Z]/.test(this.password);

    if (!this.username.trim()) {
      this.errorMessage = 'El nombre de usuario es obligatorio.';
      return;
    }

    if (!tieneMayuscula) {
      this.errorMessage = 'La contraseña debe tener al menos una mayúscula.';
      return;
    }

    
    localStorage.setItem('token', 'fake-jwt-token');
    this.router.navigate(['/gastos']);
  }
}