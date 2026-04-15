import { TestBed } from '@angular/core/testing';
import { IncidentMockService } from './incident-mock.service';
import { firstValueFrom } from 'rxjs';

describe('IncidentMockService', () => {
  let service: IncidentMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IncidentMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return mock incidents', async () => {
    const incidents = await firstValueFrom(service.getIncidents());
    expect(incidents.length).toBeGreaterThanOrEqual(5);
  });

  it('should add a new incident', async () => {
    const newIncident = { title: 'Test Incident', description: 'Test description for incident', severity: 'High' as const, status: 'Open' as const };
    const created = await firstValueFrom(service.postIncident(newIncident));

    expect(created.id).toBeTruthy();
    expect(created.title).toBe('Test Incident');
    expect(created.timestamp).toBeTruthy();

    const all = await firstValueFrom(service.getIncidents());
    expect(all.find((i) => i.id === created.id)).toBeTruthy();
  });

  it('should update incident status', async () => {
    const result = await firstValueFrom(service.patchStatus('1', 'Resolved'));
    expect(result.status).toBe('Resolved');

    const all = await firstValueFrom(service.getIncidents());
    expect(all.find((i) => i.id === '1')?.status).toBe('Resolved');
  });

  it('should delete an incident', async () => {
    const deletedId = await firstValueFrom(service.deleteIncident('1'));
    expect(deletedId).toBe('1');

    const all = await firstValueFrom(service.getIncidents());
    expect(all.find((i) => i.id === '1')).toBeUndefined();
  });
});
