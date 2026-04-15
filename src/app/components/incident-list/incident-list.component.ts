import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Incident } from '../../models/incident.model';
import { FilterComponent } from '../filter/filter.component';
import { IncidentCardComponent } from '../incident-card/incident-card.component';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [RouterLink, FilterComponent, IncidentCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './incident-list.component.html',
  styleUrls: ['./incident-list.component.css'],
})
export class IncidentListComponent {
  incidents = input<Incident[]>([]);
  loading = input(false);
  error = input<string | null>(null);
  activeSeverity = input('All');
  activeStatus = input('All');
  searchChange = output<string>();
  severityChange = output<string>();
  statusChange = output<string>();
  deleteIncident = output<string>();
}
