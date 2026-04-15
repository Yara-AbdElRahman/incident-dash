import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map, tap } from 'rxjs/operators';
import { Incident } from '../models/incident.model';

const MOCK_INCIDENTS: Incident[] = [
  { id: '1', title: 'Database Connection Timeout', description: 'Primary DB cluster experiencing intermittent connection timeouts under peak load.', severity: 'High', status: 'Open', timestamp: new Date('2024-12-01T08:30:00') },
  { id: '2', title: 'SSL Certificate Expiry Warning', description: 'Production SSL certificate expires in 7 days. Renewal process needs to be initiated.', severity: 'Medium', status: 'In Progress', timestamp: new Date('2024-12-02T10:15:00') },
  { id: '3', title: 'Memory Leak in Auth Service', description: 'Auth microservice memory usage grows unbounded after 48h uptime.', severity: 'High', status: 'Open', timestamp: new Date('2024-12-03T14:00:00') },
  { id: '4', title: 'CDN Cache Invalidation Delay', description: 'Static assets taking 15+ minutes to propagate after deployment.', severity: 'Low', status: 'Resolved', timestamp: new Date('2024-12-04T09:45:00') },
  { id: '5', title: 'API Rate Limiter Misconfigured', description: 'Rate limiter allowing 10x configured threshold on /api/v2 endpoints.', severity: 'Medium', status: 'Open', timestamp: new Date('2024-12-05T11:20:00') },
  { id: '6', title: 'Log Aggregation Pipeline Down', description: 'Fluentd pods crashing in logging namespace, no logs flowing to Elasticsearch.', severity: 'High', status: 'In Progress', timestamp: new Date('2024-12-06T16:00:00') },
];

@Injectable({ providedIn: 'root' })
export class IncidentMockService {
  private incidents$ = new BehaviorSubject<Incident[]>(MOCK_INCIDENTS);

  getIncidents(): Observable<Incident[]> {
    return this.incidents$.asObservable().pipe(delay(500));
  }

  postIncident(data: Omit<Incident, 'id' | 'timestamp'>): Observable<Incident> {
    const incident: Incident = {
      ...data,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    const current = this.incidents$.getValue();
    this.incidents$.next([...current, incident]);
    return of(incident).pipe(delay(500));
  }

  patchStatus(id: string, status: Incident['status']): Observable<{ id: string; status: Incident['status'] }> {
    const current = this.incidents$.getValue();
    this.incidents$.next(current.map((i) => (i.id === id ? { ...i, status } : i)));
    return of({ id, status }).pipe(delay(500));
  }

  deleteIncident(id: string): Observable<string> {
    const current = this.incidents$.getValue();
    this.incidents$.next(current.filter((i) => i.id !== id));
    return of(id).pipe(delay(500));
  }
}
