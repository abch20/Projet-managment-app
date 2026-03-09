import { Routes } from '@angular/router';

export const bidsRoutes: Routes = [
  { path: '', loadComponent: () => import('./bid-list.component').then(m => m.BidListComponent) }
];