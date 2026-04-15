import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, switchMap, map } from 'rxjs';
import { MatSelectChange } from '@angular/material/select';
import { Incident } from '../../models/incident.model';
import { selectIncidentById, selectLoading } from '../../store/incident.selectors';
import * as IncidentActions from '../../store/incident.actions';
import { IncidentDetailsComponent } from '../../components/incident-details/incident-details.component';

@Component({
  selector: 'app-incident-details-container',
  standalone: true,
  imports: [CommonModule, IncidentDetailsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './incident-details-container.component.html',
})
export class IncidentDetailsContainerComponent {
  private store = inject(Store);
  private route = inject(ActivatedRoute);

  loading$: Observable<boolean> = this.store.select(selectLoading);

  incident$: Observable<Incident | null> = this.route.paramMap.pipe(
    map((params) => params.get('id')!),
    switchMap((id) => this.store.select(selectIncidentById(id)))
  );

  onStatusChange(event: MatSelectChange): void {
    const status = event.value as Incident['status'];
    const id = this.route.snapshot.paramMap.get('id')!;
    this.store.dispatch(IncidentActions.updateStatus({ id, status }));
  }
}
