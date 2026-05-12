import { Routes } from '@angular/router';

import { ExpensesPage } from './pages/expenses/expenses';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'gastos',
    component: ExpensesPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
