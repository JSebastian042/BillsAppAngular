import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, concatMap, exhaustMap, map, of, switchMap, take } from 'rxjs';

import { getNextExpenseId, toExpense } from '../../models/expense.model';
import { ExpensesService } from '../../services/expenses.service';
import { ExpensesActions } from './expenses.actions';
import { selectAllExpenses } from './expenses.selectors';

@Injectable()
export class ExpensesEffects {
  private readonly actions$ = inject(Actions);
  private readonly expensesService = inject(ExpensesService);
  private readonly store = inject(Store);

  readonly loadExpenses$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpensesActions.loadExpenses),
      exhaustMap(() =>
        this.expensesService.getExpenses().pipe(
          map((expenses) => ExpensesActions.loadExpensesSuccess({ expenses })),
          catchError((error: unknown) =>
            of(ExpensesActions.loadExpensesFailure({ error: getErrorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  readonly createExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpensesActions.createExpense),
      concatMap(({ draft }) =>
        this.store.select(selectAllExpenses).pipe(
          take(1),
          switchMap((expenses) => {
            const expense = toExpense(draft, getNextExpenseId(expenses));

            return this.expensesService.createExpense(expense).pipe(
              map(() => ExpensesActions.createExpenseSuccess({ expense })),
              catchError((error: unknown) =>
                of(ExpensesActions.createExpenseFailure({ error: getErrorMessage(error) })),
              ),
            );
          }),
        ),
      ),
    ),
  );

  readonly updateExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpensesActions.updateExpense),
      concatMap(({ id, draft }) => {
        const expense = toExpense(draft, id);

        return this.expensesService.updateExpense(expense).pipe(
          map((updatedExpense) =>
            ExpensesActions.updateExpenseSuccess({ expense: updatedExpense }),
          ),
          catchError((error: unknown) =>
            of(ExpensesActions.updateExpenseFailure({ error: getErrorMessage(error) })),
          ),
        );
      }),
    ),
  );

  readonly deleteExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpensesActions.deleteExpense),
      concatMap(({ id }) =>
        this.expensesService.deleteExpense(id).pipe(
          map(() => ExpensesActions.deleteExpenseSuccess({ id })),
          catchError((error: unknown) =>
            of(ExpensesActions.deleteExpenseFailure({ error: getErrorMessage(error) })),
          ),
        ),
      ),
    ),
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    const apiMessage =
      typeof error.error === 'object' && error.error && 'message' in error.error
        ? String(error.error.message)
        : null;

    return apiMessage ?? error.message ?? 'No fue posible completar la solicitud.';
  }

  return 'No fue posible completar la solicitud.';
}
