// app.routes.ts

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public-layout/public-layout')
        .then(m => m.PublicLayout)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./layouts/private-layout/private-layout')
        .then(m => m.PrivateLayout)
  }
];