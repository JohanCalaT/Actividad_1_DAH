import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { ClientDetailPage } from './client-detail.page';

describe('ClientDetailPage', () => {
  let component: ClientDetailPage;
  let fixture: ComponentFixture<ClientDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientDetailPage],
      providers: [
        provideRouter([]),
        provideIonicAngular()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClientDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('RED: should receive client ID via @Input() and render it', () => {
    // Simulating component input binding from the router
    fixture.componentRef.setInput('id', '123');
    fixture.detectChanges();

    // The component TS property should reflect the input
    expect(component.id).toBe('123');

    // The template should render the ID (testing DOM)
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.client-id')?.textContent).toContain('123');
  });
});
