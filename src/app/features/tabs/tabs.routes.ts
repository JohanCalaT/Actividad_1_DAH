import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        children: [
          {
            path: '',
            loadComponent: () => import('@app/features/tab1/tab1.page').then((m) => m.Tab1Page),
          },
          {
            path: 'client/:id',
            loadComponent: () => import('@app/features/client-detail/client-detail.page').then((m) => m.ClientDetailPage),
          }
        ]
      },
      {
        path: 'tab2',
        children: [
          {
            path: '',
            loadComponent: () => import('@app/features/tab2/tab2.page').then((m) => m.Tab2Page),
          },
          {
            path: 'reservation/:id',
            loadComponent: () => import('@app/features/reservation-detail/reservation-detail.page').then((m) => m.ReservationDetailPage),
          }
        ]
      },
      {
        path: 'tab3',
        children: [
          {
            path: '',
            loadComponent: () => import('@app/features/tab3/tab3.page').then((m) => m.Tab3Page),
          },
          {
            path: 'product/:id',
            loadComponent: () => import('@app/features/product-detail/product-detail.page').then((m) => m.ProductDetailPage),
          }
        ]
      },
      {
        path: '',
        redirectTo: 'tab2',
        pathMatch: 'full',
      },
    ],
  }
];
