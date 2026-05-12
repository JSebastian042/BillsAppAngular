import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard } from './auth.guard';
import { provideRouter } from '@angular/router';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('authGuard', () => {
  
  const routerSpy = { navigate: vi.fn() };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        
        { provide: Router, useValue: routerSpy }
      ]
    });
   
    localStorage.clear();
    
    vi.clearAllMocks();
  });

  it('debería retornar true si existe un token en el localStorage', () => {
    
    localStorage.setItem('token', 'token-de-prueba-123');

    
    const result = TestBed.runInInjectionContext(() => 
      authGuard({} as any, {} as any)
    );

   
    expect(result).toBe(true);
  });

  it('debería retornar false y navegar al login si NO hay token', () => {
    
    localStorage.removeItem('token');

    
    const result = TestBed.runInInjectionContext(() => 
      authGuard({} as any, {} as any)
    );

    
    expect(result).toBe(false);
   
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });
});