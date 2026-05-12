import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ExpensesPage } from './expenses';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { ExpensesActions } from '../../features/expenses/expenses.actions';
import { 
  selectAllExpenses, 
  selectExpensesLoading 
} from '../../features/expenses/expenses.selectors';

describe('ExpensesPage', () => {
  let component: ExpensesPage;
  let fixture: ComponentFixture<ExpensesPage>;
  let store: MockStore;

  
  const initialState = {
    expenses: { items: [], loading: false, error: null }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
     
      imports: [ExpensesPage],
      providers: [
        provideMockStore({
          initialState,
          selectors: [
            { selector: selectAllExpenses, value: [] },
            { selector: selectExpensesLoading, value: false }
          ]
        })
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ExpensesPage);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    
   
    vi.spyOn(store, 'dispatch');
    fixture.detectChanges();
  });

  it('debería crearse el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería disparar la acción de cargar gastos al iniciar', () => {
    
    expect(store.dispatch).toHaveBeenCalledWith(ExpensesActions.loadExpenses());
  });
});