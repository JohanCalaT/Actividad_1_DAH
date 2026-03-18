import { Component, Input, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonList, IonItem, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, businessOutline } from 'ionicons/icons';

@Component({
  selector: 'app-client-detail',
  templateUrl: './client-detail.page.html',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonList, IonItem, IonLabel
  ]
})
export class ClientDetailPage {
  @Input() id: string = '';

  constructor() {
    addIcons({ personOutline, businessOutline });
  }
}
