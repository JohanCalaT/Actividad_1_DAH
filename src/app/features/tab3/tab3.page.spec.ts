import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NavController, provideIonicAngular } from '@ionic/angular/standalone';
import { Tab3Page } from './tab3.page';
import { By } from '@angular/platform-browser';

import { Router, provideRouter } from '@angular/router';

describe('Tab3Page', () => {
  let component: Tab3Page;
  let fixture: ComponentFixture<Tab3Page>;
  let navCtrlSpy: jasmine.SpyObj<NavController>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    navCtrlSpy = jasmine.createSpyObj('NavController', ['navigateRoot']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [Tab3Page],
      providers: [
        { provide: NavController, useValue: navCtrlSpy },
        { provide: Router, useValue: routerSpy },
        provideIonicAngular(),
        provideRouter([])
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(Tab3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('RED: should call navCtrl.navigateRoot("/login") when logout is clicked', () => {
    // Find logout button
    const logoutBtn = fixture.debugElement.query(By.css('.logout-btn'));
    logoutBtn.triggerEventHandler('click', null);

    // Verify navigateRoot was called
    expect(navCtrlSpy.navigateRoot).toHaveBeenCalledWith('/login');
  });

  it('RED: should call router.navigate when a product is clicked', () => {
    const productId = component.products[0].id;
    component.goToDetail(productId);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/tabs/tab3/product', productId]);
  });
});
