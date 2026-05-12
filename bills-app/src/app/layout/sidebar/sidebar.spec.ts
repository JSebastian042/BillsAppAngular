import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar'; 
import { Router, provideRouter } from '@angular/router';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;
  const routerSpy = { navigate: vi.fn() };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería existir el componente sidebar', () => {
    expect(component).toBeTruthy();
  });

  it('debería navegar a la ruta correspondiente cuando se llame a goTo', () => {
    
    const ruta = '/gastos';
    
    
    if (component.goTo) {
      component.goTo(ruta);
      expect(routerSpy.navigate).toHaveBeenCalledWith([ruta]);
    }
  });
});