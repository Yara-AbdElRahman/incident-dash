import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Incident } from '../../models/incident.model';
import { selectAllIncidents, selectLoading, selectError } from '../../store/incident.selectors';
import * as IncidentActions from '../../store/incident.actions';
import { IncidentListComponent } from '../../components/incident-list/incident-list.component';
import { StatsHeaderContainerComponent } from '../stats-header/stats-header-container.component';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-incident-list-container',
  standalone: true,
  imports: [CommonModule, IncidentListComponent, StatsHeaderContainerComponent, ConfirmDialogComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './incident-list-container.component.html',
})
export class IncidentListContainerComponent implements OnInit {
  private store = inject(Store);
  private search$ = new BehaviorSubject<string>('');
  private severity$ = new BehaviorSubject<string>('All');
  private status$ = new BehaviorSubject<string>('All');

  deleteId: string | null = null;

  loading$: Observable<boolean> = this.store.select(selectLoading);
  error$: Observable<string | null> = this.store.select(selectError);
  activeSeverity$ = this.severity$.asObservable();
  activeStatus$ = this.status$.asObservable();

  filteredIncidents$: Observable<Incident[]> = combineLatest([
    this.store.select(selectAllIncidents),
    this.search$,
    this.severity$,
    this.status$,
  ]).pipe(
    map(([incidents, search, severity, status]) =>
      incidents.filter((i) => {
        const matchSearch = !search || i.title.toLowerCase().includes(search) || i.description.toLowerCase().includes(search);
        const matchSeverity = severity === 'All' || i.severity === severity;
        const matchStatus = status === 'All' || i.status === status;
        return matchSearch && matchSeverity && matchStatus;
      })
    )
  );

  ngOnInit(): void {
    this.store.dispatch(IncidentActions.loadIncidents());
  }

  onSearchChange(search: string): void { this.search$.next(search); }
  onSeverityChange(severity: string): void { this.severity$.next(severity); }
  onStatusChange(status: string): void { this.status$.next(status); }

  onDeleteRequest(id: string): void {
    this.deleteId = id;
  }

  onDeleteConfirm(): void {
    if (this.deleteId) {
      this.store.dispatch(IncidentActions.deleteIncident({ id: this.deleteId }));
      this.deleteId = null;
    }
  }
}
