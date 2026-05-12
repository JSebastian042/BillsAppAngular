import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { ExpensesPage } from './pages/expenses/expenses';
import { HomePage } from './pages/home/home';
// Importa tu nuevo componente de login (ajusta la ruta si es necesario)
import { LoginPage } from './pages/login/login'; 

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPage, 
  },
  {
    path: '',
    component: HomePage,
    canActivate: [authGuard] 
  },
  {
    path: 'gastos',
    component: ExpensesPage,
    canActivate: [authGuard] 
  },
  {
    path: '**',
    redirectTo: '',
  },
];