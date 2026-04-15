import { createAction, props } from '@ngrx/store';
import { Incident } from '../models/incident.model';

// Load
export const loadIncidents = createAction('[Incident] Load Incidents');
export const loadIncidentsSuccess = createAction('[Incident] Load Incidents Success', props<{ incidents: Incident[] }>());
export const loadIncidentsFailure = createAction('[Incident] Load Incidents Failure', props<{ error: string }>());

// Add
export const addIncident = createAction('[Incident] Add Incident', props<{ incident: Omit<Incident, 'id' | 'timestamp'> }>());
export const addIncidentSuccess = createAction('[Incident] Add Incident Success', props<{ incident: Incident }>());
export const addIncidentFailure = createAction('[Incident] Add Incident Failure', props<{ error: string }>());

// Update Status
export const updateStatus = createAction('[Incident] Update Status', props<{ id: string; status: Incident['status'] }>());
export const updateStatusSuccess = createAction('[Incident] Update Status Success', props<{ id: string; status: Incident['status'] }>());
export const updateStatusFailure = createAction('[Incident] Update Status Failure', props<{ error: string }>());

// Delete
export const deleteIncident = createAction('[Incident] Delete Incident', props<{ id: string }>());
export const deleteIncidentSuccess = createAction('[Incident] Delete Incident Success', props<{ id: string }>());
export const deleteIncidentFailure = createAction('[Incident] Delete Incident Failure', props<{ error: string }>());
