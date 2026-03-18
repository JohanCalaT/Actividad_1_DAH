import { Component, Input } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonList, IonItem, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-reservation-detail',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonList, IonItem, IonLabel
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/tab2" text="Volver"></ion-back-button>
        </ion-buttons>
        <ion-title>Detalle de Reserva</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding">
      <ion-card>
        <ion-card-header>
          <div style="display: flex; align-items: center; gap: 10px;">
            <ion-icon name="calendar-outline" color="primary" style="font-size: 24px;"></ion-icon>
            <ion-card-title>Datos de la Reserva</ion-card-title>
          </div>
        </ion-card-header>
        <ion-card-content>
          <ion-list lines="none">
            <ion-item>
              <ion-label>
                <p>Identificador</p>
                <h2 class="reservation-id" style="font-weight: bold; color: var(--ion-color-primary);">#{{ id }}</h2>
              </ion-label>
            </ion-item>
            <ion-item>
              <ion-icon name="time-outline" slot="start"></ion-icon>
              <ion-label>
                <p>Tipo de Estancia</p>
                <h2>Premium Almería</h2>
              </ion-label>
            </ion-item>
          </ion-list>
        </ion-card-content>
      </ion-card>
    </ion-content>
  `
})
export class ReservationDetailPage {
  @Input() id!: string;

  constructor() {
    addIcons({ calendarOutline, timeOutline });
  }
}
