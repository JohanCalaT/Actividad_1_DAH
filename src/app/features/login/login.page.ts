import { Component } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon 
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { personCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, RouterLink],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-title>Acceso</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding ion-text-center">
      <div style="margin-top: 10vh;">
        <ion-icon name="person-circle-outline" style="font-size: 80px; color: var(--ion-color-primary);"></ion-icon>
        <h1 style="font-weight: 700; margin-top: 20px;">Bienvenido</h1>
        <p style="color: var(--ion-color-medium); margin-bottom: 30px;">Inicie sesión para continuar</p>
        <ion-button expand="block" shape="round" routerLink="/tabs/tab2" style="height: 50px; font-weight: 600;">
          Entrar al Sistema
        </ion-button>
      </div>
    </ion-content>
  `
})
export class LoginPage {
  constructor() {
    addIcons({ personCircleOutline });
  }
}
