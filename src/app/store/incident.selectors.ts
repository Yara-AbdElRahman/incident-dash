import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IncidentState } from './incident.reducer';

export const selectIncidentState = createFeatureSelector<IncidentState>('incidents');

export const selectAllIncidents = createSelector(selectIncidentState, (state) => state.incidents);

export const selectLoading = createSelector(selectIncidentState, (state) => state.loading);

export const selectError = createSelector(selectIncidentState, (state) => state.error);

export const selectIncidentById = (id: string) =>
  createSelector(selectAllIncidents, (incidents) => incidents.find((i) => i.id === id) ?? null);
