export enum ExpenseCategory {
  Food = 0,
  Transportation = 1,
  Entertainment = 2,
  Utilities = 3,
  Healthcare = 4,
  Other = 5,
}

export interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
}

export interface ExpenseFormValue {
  description: string;
  amount: number | null;
  date: string;
  category: ExpenseCategory;
}

export const expenseCategoryOptions: ReadonlyArray<{
  value: ExpenseCategory;
  label: string;
}> = [
  { value: ExpenseCategory.Food, label: 'Comida' },
  { value: ExpenseCategory.Transportation, label: 'Transporte' },
  { value: ExpenseCategory.Entertainment, label: 'Entretenimiento' },
  { value: ExpenseCategory.Utilities, label: 'Servicios' },
  { value: ExpenseCategory.Healthcare, label: 'Salud' },
  { value: ExpenseCategory.Other, label: 'Otro' },
];

export function createEmptyExpenseForm(): ExpenseFormValue {
  return {
    description: '',
    amount: null,
    date: new Date().toISOString().slice(0, 10),
    category: ExpenseCategory.Other,
  };
}

export function createExpenseFormFromExpense(expense: Expense): ExpenseFormValue {
  return {
    description: expense.description,
    amount: expense.amount,
    date: toInputDate(expense.date),
    category: expense.category,
  };
}

export function isExpenseFormValid(form: ExpenseFormValue): boolean {
  return (
    form.description.trim().length > 0 &&
    form.date.trim().length > 0 &&
    form.amount !== null &&
    Number.isFinite(form.amount) &&
    form.amount > 0
  );
}

export function toExpense(form: ExpenseFormValue, id: number): Expense {
  return {
    id,
    description: form.description.trim(),
    amount: Number(form.amount),
    date: `${form.date}T00:00:00`,
    category: Number(form.category) as ExpenseCategory,
  };
}

export function toInputDate(value: string): string {
  return value.slice(0, 10);
}

export function getNextExpenseId(expenses: Expense[]): number {
  return expenses.reduce((highestId, expense) => Math.max(highestId, expense.id), 0) + 1;
}

export function getExpenseCategoryLabel(category: ExpenseCategory): string {
  return (
    expenseCategoryOptions.find((option) => option.value === category)?.label ?? 'Sin categoria'
  );
}
