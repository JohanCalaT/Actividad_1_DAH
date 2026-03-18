import { Component, inject } from '@angular/core';
import { NavController, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton]
})
export class Tab2Page {
  private navCtrl = inject(NavController);

  reservations = [
    { id: '101', date: '01/06/2025', time: '18:00', room: '101' },
    { id: '102', date: '02/06/2025', time: '20:30', room: '105' },
    { id: '103', date: '03/06/2025', time: '13:00', room: '202' }
  ];

  constructor() {}

  goToDetail(id: string) {
    this.navCtrl.navigateForward(`/tabs/tab2/reservation/${id}`);
  }
}
