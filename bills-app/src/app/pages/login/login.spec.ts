import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPage } from './login';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;
  const routerSpy = { navigate: vi.fn() };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPage, FormsModule],
      providers: [{ provide: Router, useValue: routerSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

it('debería fallar si la contraseña no tiene al menos una mayúscula', () => {
  component.username = 'JuanSebastian';
  component.password = 'todoenminusculas123'; 

  
  component.onLogin();

  
  expect(localStorage.getItem('token')).toBeNull();
  expect(routerSpy.navigate).not.toHaveBeenCalled();
});
});