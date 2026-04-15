import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'incidents', pathMatch: 'full' },
  { path: 'incidents', loadComponent: () => import('./containers/incident-list/incident-list-container.component').then((m) => m.IncidentListContainerComponent) },
  { path: 'incidents/add', loadComponent: () => import('./containers/add-incident/add-incident-container.component').then((m) => m.AddIncidentContainerComponent) },
  { path: 'incidents/:id', loadComponent: () => import('./containers/incident-details/incident-details-container.component').then((m) => m.IncidentDetailsContainerComponent) },
];
