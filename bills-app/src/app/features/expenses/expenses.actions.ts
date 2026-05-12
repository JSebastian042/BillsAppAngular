import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { Expense, ExpenseFormValue } from '../../models/expense.model';

export const ExpensesActions = createActionGroup({
  source: 'Expenses',
  events: {
    'Load Expenses': emptyProps(),
    'Load Expenses Success': props<{ expenses: Expense[] }>(),
    'Load Expenses Failure': props<{ error: string }>(),
    'Create Expense': props<{ draft: ExpenseFormValue }>(),
    'Create Expense Success': props<{ expense: Expense }>(),
    'Create Expense Failure': props<{ error: string }>(),
    'Update Expense': props<{ id: number; draft: ExpenseFormValue }>(),
    'Update Expense Success': props<{ expense: Expense }>(),
    'Update Expense Failure': props<{ error: string }>(),
    'Delete Expense': props<{ id: number }>(),
    'Delete Expense Success': props<{ id: number }>(),
    'Delete Expense Failure': props<{ error: string }>(),
    'Clear Error': emptyProps(),
  },
});
