import { Component, effect, inject, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { CurrencyPipe } from '@angular/common';

import {
  createEmptyExpenseForm,
  createExpenseFormFromExpense,
  Expense,
  ExpenseCategory,
  ExpenseFormValue,
  expenseCategoryOptions,
  getExpenseCategoryLabel,
  isExpenseFormValid,
  toInputDate,
} from '../../models/expense.model';
import { ExpensesActions } from '../../features/expenses/expenses.actions';
import {
  selectAllExpenses,
  selectExpensesError,
  selectExpensesLoading,
  selectExpensesSaving,
} from '../../features/expenses/expenses.selectors';

@Component({
  selector: 'app-expenses-page',
  standalone: true,
  imports: [FormsModule, DecimalPipe, CurrencyPipe],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css',
})
export class ExpensesPage implements OnInit {
  private readonly store = inject(Store);

  protected readonly expenses = this.store.selectSignal(selectAllExpenses);
  protected readonly loading = this.store.selectSignal(selectExpensesLoading);
  protected readonly saving = this.store.selectSignal(selectExpensesSaving);
  protected readonly error = this.store.selectSignal(selectExpensesError);
  protected readonly categoryOptions = expenseCategoryOptions;

  protected isModalOpen = false;
  protected editingExpenseId: number | null = null;
  protected draftExpense: ExpenseFormValue = createEmptyExpenseForm();
  private shouldCloseModalAfterSave = false;

  constructor() {
    effect(() => {
      const saving = this.saving();
      const error = this.error();

      if (!saving && this.shouldCloseModalAfterSave) {
        if (!error) {
          this.closeModal();
        }

        this.shouldCloseModalAfterSave = false;
      }
    });
  }

  ngOnInit(): void {
    this.store.dispatch(ExpensesActions.loadExpenses());
  }

  protected openCreateModal(): void {
    this.editingExpenseId = null;
    this.draftExpense = createEmptyExpenseForm();
    this.isModalOpen = true;
    this.store.dispatch(ExpensesActions.clearError());
  }

  protected openEditModal(item: Expense): void {
    this.editingExpenseId = item.id;
    this.draftExpense = createExpenseFormFromExpense(item);
    this.isModalOpen = true;
    this.store.dispatch(ExpensesActions.clearError());
  }

  protected closeModal(): void {
    this.editingExpenseId = null;
    this.draftExpense = createEmptyExpenseForm();
    this.isModalOpen = false;
    this.shouldCloseModalAfterSave = false;
    this.store.dispatch(ExpensesActions.clearError());
  }

  protected saveExpense(): void {
    if (!this.isDraftValid) {
      return;
    }

    this.shouldCloseModalAfterSave = true;

    if (this.editingExpenseId === null) {
      this.store.dispatch(ExpensesActions.createExpense({ draft: this.draftExpense }));
      return;
    }

    this.store.dispatch(
      ExpensesActions.updateExpense({
        id: this.editingExpenseId,
        draft: this.draftExpense,
      }),
    );
  }

  protected deleteExpense(id: number): void {
    this.store.dispatch(ExpensesActions.deleteExpense({ id }));
  }

  protected get isEditing(): boolean {
    return this.editingExpenseId !== null;
  }

  protected get isDraftValid(): boolean {
    return isExpenseFormValid(this.draftExpense);
  }

  protected dismissError(): void {
    this.store.dispatch(ExpensesActions.clearError());
  }

  protected formatDate(value: string): string {
    return toInputDate(value);
  }

  protected getCategoryLabel(category: ExpenseCategory): string {
    return getExpenseCategoryLabel(category);
  }
}
