import { Component, ChangeDetectionStrategy, inject, input, output } from '@angular/core';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Incident } from '../../models/incident.model';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css'],
})
export class FilterComponent {
  activeSeverity = input('All');
  activeStatus = input('All');
  searchChange = output<string>();
  severityChange = output<string>();
  statusChange = output<string>();

  searchCtrl = new FormControl('');
  severities: Array<'All' | Incident['severity']> = ['All', 'High', 'Medium', 'Low'];
  statuses: Array<'All' | Incident['status']> = ['All', 'Open', 'In Progress', 'Resolved'];

  private destroyRef = inject(DestroyRef);

  constructor() {
    this.searchCtrl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((v) => this.searchChange.emit((v ?? '').toLowerCase()));
  }
}
