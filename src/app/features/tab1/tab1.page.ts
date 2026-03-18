import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, RouterLink, CommonModule]
})
export class Tab1Page {
  clients = [
    { id: '1', name: 'Agrícola Almería', industry: 'Agricultura' },
    { id: '2', name: 'Hoteles El Toyo', industry: 'Turismo' },
    { id: '3', name: 'Mármoles Macael', industry: 'Construcción' }
  ];

  constructor() {}
}
