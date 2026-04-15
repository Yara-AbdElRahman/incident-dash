import { createReducer, on } from '@ngrx/store';
import { Incident } from '../models/incident.model';
import * as IncidentActions from './incident.actions';

export interface IncidentState {
  incidents: Incident[];
  loading: boolean;
  error: string | null;
}

export const initialState: IncidentState = {
  incidents: [],
  loading: false,
  error: null,
};

export const incidentReducer = createReducer(
  initialState,

  // Load
  on(IncidentActions.loadIncidents, (state) => ({ ...state, loading: true, error: null })),
  on(IncidentActions.loadIncidentsSuccess, (state, { incidents }) => ({ ...state, incidents, loading: false })),
  on(IncidentActions.loadIncidentsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  // Add
  on(IncidentActions.addIncident, (state) => ({ ...state, loading: true, error: null })),
  on(IncidentActions.addIncidentSuccess, (state, { incident }) => ({
    ...state,
    incidents: [...state.incidents, incident],
    loading: false,
  })),
  on(IncidentActions.addIncidentFailure, (state, { error }) => ({ ...state, loading: false, error })),

  // Update Status
  on(IncidentActions.updateStatus, (state) => ({ ...state, loading: true, error: null })),
  on(IncidentActions.updateStatusSuccess, (state, { id, status }) => ({
    ...state,
    loading: false,
    incidents: state.incidents.map((i) => (i.id === id ? { ...i, status } : i)),
  })),
  on(IncidentActions.updateStatusFailure, (state, { error }) => ({ ...state, loading: false, error })),

  // Delete
  on(IncidentActions.deleteIncident, (state) => ({ ...state, loading: true, error: null })),
  on(IncidentActions.deleteIncidentSuccess, (state, { id }) => ({
    ...state,
    loading: false,
    incidents: state.incidents.filter((i) => i.id !== id),
  })),
  on(IncidentActions.deleteIncidentFailure, (state, { error }) => ({ ...state, loading: false, error })),
);
