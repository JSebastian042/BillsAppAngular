import { EntityState, createEntityAdapter } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';

import { Expense } from '../../models/expense.model';
import { ExpensesActions } from './expenses.actions';

export interface ExpensesState extends EntityState<Expense> {
  loading: boolean;
  saving: boolean;
  error: string | null;
  loaded: boolean;
}

const expensesAdapter = createEntityAdapter<Expense>({
  sortComparer: (leftExpense, rightExpense) =>
    rightExpense.id - leftExpense.id || rightExpense.date.localeCompare(leftExpense.date),
});

const initialState: ExpensesState = expensesAdapter.getInitialState({
  loading: false,
  saving: false,
  error: null,
  loaded: false,
});

export const expensesFeature = createFeature({
  name: 'expenses',
  reducer: createReducer(
    initialState,
    on(ExpensesActions.loadExpenses, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(ExpensesActions.loadExpensesSuccess, (state, { expenses }) =>
      expensesAdapter.setAll(expenses, {
        ...state,
        loading: false,
        loaded: true,
      }),
    ),
    on(ExpensesActions.loadExpensesFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
    on(
      ExpensesActions.createExpense,
      ExpensesActions.updateExpense,
      ExpensesActions.deleteExpense,
      (state) => ({
        ...state,
        saving: true,
        error: null,
      }),
    ),
    on(ExpensesActions.createExpenseSuccess, (state, { expense }) =>
      expensesAdapter.addOne(expense, {
        ...state,
        saving: false,
      }),
    ),
    on(ExpensesActions.updateExpenseSuccess, (state, { expense }) =>
      expensesAdapter.upsertOne(expense, {
        ...state,
        saving: false,
      }),
    ),
    on(ExpensesActions.deleteExpenseSuccess, (state, { id }) =>
      expensesAdapter.removeOne(id, {
        ...state,
        saving: false,
      }),
    ),
    on(
      ExpensesActions.createExpenseFailure,
      ExpensesActions.updateExpenseFailure,
      ExpensesActions.deleteExpenseFailure,
      (state, { error }) => ({
        ...state,
        saving: false,
        error,
      }),
    ),
    on(ExpensesActions.clearError, (state) => ({
      ...state,
      error: null,
    })),
  ),
  extraSelectors: ({ selectExpensesState }) => expensesAdapter.getSelectors(selectExpensesState),
});

export const {
  name: expensesFeatureKey,
  reducer: expensesReducer,
  selectExpensesState,
  selectLoading,
  selectSaving,
  selectError,
  selectLoaded,
  selectIds,
  selectEntities,
  selectAll,
  selectTotal,
} = expensesFeature;
