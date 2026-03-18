import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavController, provideIonicAngular } from '@ionic/angular/standalone';
import { Tab2Page } from './tab2.page';
import { By } from '@angular/platform-browser';

describe('Tab2Page', () => {
  let component: Tab2Page;
  let fixture: ComponentFixture<Tab2Page>;
  let navCtrlSpy: jasmine.SpyObj<NavController>;

  beforeEach(async () => {
    navCtrlSpy = jasmine.createSpyObj('NavController', ['navigateForward']);

    await TestBed.configureTestingModule({
      imports: [Tab2Page],
      providers: [
        { provide: NavController, useValue: navCtrlSpy },
        provideIonicAngular()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Tab2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('RED: should call navCtrl.navigateForward with correct path when a reservation is clicked', () => {
    // Asserting we have mock data
    expect(component.reservations.length).toBeGreaterThan(0);
    
    // Simulate click on the "Ver Detalle" button
    const detailBtn = fixture.debugElement.query(By.css('.reservation-item ion-button'));
    detailBtn.triggerEventHandler('click', null);

    // Verify navigation was called
    const expectedId = component.reservations[0].id;
    expect(navCtrlSpy.navigateForward).toHaveBeenCalledWith(`/tabs/tab2/reservation/${expectedId}`);
  });
});
