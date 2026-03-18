import { Component, inject } from '@angular/core';
import { NavController, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logOutOutline } from 'ionicons/icons';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonIcon, CurrencyPipe]
})
export class Tab3Page {
  private navCtrl = inject(NavController);
  private router = inject(Router);

  products = [
    { id: 'p1', name: 'Software Almería ERP', price: 1200.00 },
    { id: 'p2', name: 'Kit Sensor Humedad', price: 85.50 },
    { id: 'p3', name: 'Servicio Cloud Local', price: 29.99 }
  ];

  constructor() {
    addIcons({ logOutOutline });
  }

  goToDetail(id: string) {
    this.router.navigate(['/tabs/tab3/product', id]);
  }

  logout() {
    this.navCtrl.navigateRoot('/login');
  }
}
