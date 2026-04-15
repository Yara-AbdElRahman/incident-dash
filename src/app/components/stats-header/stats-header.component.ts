import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-stats-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stats-header.component.html',
  styleUrls: ['./stats-header.component.css'],
})
export class StatsHeaderComponent {
  total = input(0);
  openCount = input(0);
  inProgressCount = input(0);
  resolvedCount = input(0);
  highCount = input(0);
}
