import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { By } from '@angular/platform-browser';
import { Tab1Page } from './tab1.page';

describe('Tab1Page', () => {
  let component: Tab1Page;
  let fixture: ComponentFixture<Tab1Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab1Page],
      providers: [
        provideRouter([]),
        provideIonicAngular()
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(Tab1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('RED: should render a list of clients with corresponding routerLinks', () => {
    // Expected to have at least 1 client in our mock data
    expect(component.clients.length).toBeGreaterThan(0);

    const compiled = fixture.nativeElement as HTMLElement;
    const clientItems = compiled.querySelectorAll('.client-item');
    
    // Check if items are rendered
    expect(clientItems.length).toEqual(component.clients.length);

    // Simple check for first item existence and binding
    const firstItem = fixture.debugElement.query(By.css('.client-item'));
    expect(firstItem.nativeElement.textContent).toContain(component.clients[0].name);
  });
});
