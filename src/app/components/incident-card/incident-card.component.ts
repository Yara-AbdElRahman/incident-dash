import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { DatePipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Incident } from '../../models/incident.model';

@Component({
  selector: 'app-incident-card',
  standalone: true,
  imports: [RouterLink, DatePipe, SlicePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './incident-card.component.html',
  styleUrls: ['./incident-card.component.css'],
})
export class IncidentCardComponent {
  incident = input.required<Incident>();
  delete = output<string>();
}
