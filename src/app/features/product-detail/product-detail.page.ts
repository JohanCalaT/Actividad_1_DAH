import { Component, Input } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonList, IonItem, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cubeOutline, pricetagOutline } from 'ionicons/icons';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonList, IonItem, IonLabel
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/tab3" text="Volver"></ion-back-button>
        </ion-buttons>
        <ion-title>Detalle del Producto</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding">
      <ion-card>
        <ion-card-header>
          <div style="display: flex; align-items: center; gap: 10px;">
            <ion-icon name="cube-outline" color="primary" style="font-size: 24px;"></ion-icon>
            <ion-card-title>Información del Producto</ion-card-title>
          </div>
        </ion-card-header>
        <ion-card-content>
          <ion-list lines="none">
            <ion-item>
              <ion-label>
                <p>Código</p>
                <h2 style="font-weight: bold; color: var(--ion-color-primary);">REF-{{ id }}</h2>
              </ion-label>
            </ion-item>
            <ion-item>
              <ion-icon name="pricetag-outline" slot="start"></ion-icon>
              <ion-label>
                <p>Categoría</p>
                <h2>Soluciones Tecnológicas Almería</h2>
              </ion-label>
            </ion-item>
          </ion-list>
        </ion-card-content>
      </ion-card>
    </ion-content>
  `
})
export class ProductDetailPage {
  @Input() id!: string;

  constructor() {
    addIcons({ cubeOutline, pricetagOutline });
  }
}
