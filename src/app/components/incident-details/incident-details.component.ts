import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Incident } from '../../models/incident.model';

@Component({
  selector: 'app-incident-details',
  standalone: true,
  imports: [RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './incident-details.component.html',
  styleUrls: ['./incident-details.component.css'],
})
export class IncidentDetailsComponent {
  incident = input<Incident | null>(null);
  loading = input(false);
  statusChange = output<Event>();

  statuses: Incident['status'][] = ['Open', 'In Progress', 'Resolved'];
}
