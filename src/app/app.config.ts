import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { routes } from './app.routes';
import { incidentReducer } from './store/incident.reducer';
import { IncidentEffects } from './store/incident.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ incidents: incidentReducer }),
    provideEffects([IncidentEffects]),
  ],
};
