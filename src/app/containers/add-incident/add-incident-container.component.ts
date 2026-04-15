import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as IncidentActions from '../../store/incident.actions';
import { AddIncidentComponent } from '../../components/add-incident/add-incident.component';

@Component({
  selector: 'app-add-incident-container',
  standalone: true,
  imports: [AddIncidentComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-incident-container.component.html',
})
export class AddIncidentContainerComponent {
  private store = inject(Store);
  private router = inject(Router);

  onSubmit(data: { title: string; description: string; severity: string }): void {
    this.store.dispatch(IncidentActions.addIncident({
      incident: {
        title: data.title,
        description: data.description,
        severity: data.severity as 'High' | 'Medium' | 'Low',
        status: 'Open',
      },
    }));
    this.router.navigate(['/incidents']);
  }
}
