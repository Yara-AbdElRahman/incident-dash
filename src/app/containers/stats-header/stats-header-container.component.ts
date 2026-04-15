import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { selectAllIncidents } from '../../store/incident.selectors';
import { StatsHeaderComponent } from '../../components/stats-header/stats-header.component';

@Component({
  selector: 'app-stats-header-container',
  standalone: true,
  imports: [CommonModule, StatsHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stats-header-container.component.html',
})
export class StatsHeaderContainerComponent {
  private store = inject(Store);
  private incidents$ = this.store.select(selectAllIncidents);

  total$ = this.incidents$.pipe(map((i) => i.length));
  openCount$ = this.incidents$.pipe(map((i) => i.filter((x) => x.status === 'Open').length));
  inProgressCount$ = this.incidents$.pipe(map((i) => i.filter((x) => x.status === 'In Progress').length));
  resolvedCount$ = this.incidents$.pipe(map((i) => i.filter((x) => x.status === 'Resolved').length));
  highCount$ = this.incidents$.pipe(map((i) => i.filter((x) => x.severity === 'High').length));
}
