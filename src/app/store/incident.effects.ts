import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { IncidentMockService } from '../services/incident-mock.service';
import * as IncidentActions from './incident.actions';

@Injectable()
export class IncidentEffects {
  private actions$ = inject(Actions);
  private service = inject(IncidentMockService);

  loadIncidents$ = createEffect(() =>
    this.actions$.pipe(
      ofType(IncidentActions.loadIncidents),
      mergeMap(() =>
        this.service.getIncidents().pipe(
          map((incidents) => IncidentActions.loadIncidentsSuccess({ incidents })),
          catchError((error) => of(IncidentActions.loadIncidentsFailure({ error: error.message })))
        )
      )
    )
  );

  addIncident$ = createEffect(() =>
    this.actions$.pipe(
      ofType(IncidentActions.addIncident),
      mergeMap(({ incident }) =>
        this.service.postIncident(incident).pipe(
          map((created) => IncidentActions.addIncidentSuccess({ incident: created })),
          catchError((error) => of(IncidentActions.addIncidentFailure({ error: error.message })))
        )
      )
    )
  );

  updateStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(IncidentActions.updateStatus),
      mergeMap(({ id, status }) =>
        this.service.patchStatus(id, status).pipe(
          map((result) => IncidentActions.updateStatusSuccess(result)),
          catchError((error) => of(IncidentActions.updateStatusFailure({ error: error.message })))
        )
      )
    )
  );

  deleteIncident$ = createEffect(() =>
    this.actions$.pipe(
      ofType(IncidentActions.deleteIncident),
      mergeMap(({ id }) =>
        this.service.deleteIncident(id).pipe(
          map((deletedId) => IncidentActions.deleteIncidentSuccess({ id: deletedId })),
          catchError((error) => of(IncidentActions.deleteIncidentFailure({ error: error.message })))
        )
      )
    )
  );
}
