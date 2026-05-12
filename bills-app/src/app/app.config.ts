import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { registerLocaleData } from '@angular/common';
import localeEsCO from '@angular/common/locales/es-CO';

registerLocaleData(localeEsCO, 'es-CO');

import { routes } from './app.routes';
import { ExpensesEffects } from './features/expenses/expenses.effects';
import { expensesFeature } from './features/expenses/expenses.reducer';
import { EXPENSES_API_URL } from './services/expenses.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideStore(),
    provideState(expensesFeature),
    provideEffects(ExpensesEffects),
    {
      provide: EXPENSES_API_URL,
      useValue: '/api/expenses',
    },
  ],
};
