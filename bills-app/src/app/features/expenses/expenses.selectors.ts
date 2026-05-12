import { createSelector } from '@ngrx/store';

import {
  selectAll,
  selectError,
  selectLoaded,
  selectLoading,
  selectSaving,
  selectTotal,
} from './expenses.reducer';

export const selectAllExpenses = selectAll;
export const selectExpensesLoading = selectLoading;
export const selectExpensesSaving = selectSaving;
export const selectExpensesError = selectError;
export const selectExpensesLoaded = selectLoaded;
export const selectExpensesTotal = selectTotal;
export const selectHasExpenses = createSelector(selectExpensesTotal, (total) => total > 0);
