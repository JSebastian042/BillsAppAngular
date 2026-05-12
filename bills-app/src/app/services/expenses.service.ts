import { HttpClient } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { Expense } from '../models/expense.model';

export const EXPENSES_API_URL = new InjectionToken<string>('EXPENSES_API_URL');

@Injectable({
  providedIn: 'root',
})
export class ExpensesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(EXPENSES_API_URL);

  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl);
  }

  createExpense(expense: Expense): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/add`, expense);
  }

  updateExpense(expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(`${this.apiUrl}/update/${expense.id}`, expense);
  }

  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
