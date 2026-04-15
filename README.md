# 🛡️ Incident Management Dashboard

An Angular 18 standalone application for managing incidents with NgRx state management and RxJS reactive patterns.

## Setup

```bash
cd incident-dashboard
npm install
ng serve
```

Open `http://localhost:4200` in your browser.

## Run Tests

```bash
ng test
```

## Architecture

### Why NgRx + RxJS?

- **NgRx Store** provides a single source of truth for incident state, making data flow predictable and debuggable across components.
- **NgRx Effects** isolate side effects (API calls) from components, keeping them pure and testable.
- **RxJS** powers reactive filtering with `combineLatest`, debounced search with `debounceTime` + `distinctUntilChanged`, and mock API simulation with `BehaviorSubject` + `delay`.

### Project Structure

```
src/app/
├── models/
│   └── incident.model.ts          # Incident interface
├── store/
│   ├── incident.actions.ts        # NgRx actions (load, add, update, delete)
│   ├── incident.reducer.ts        # State reducer with immutable updates
│   ├── incident.selectors.ts      # Memoized selectors
│   └── incident.effects.ts        # Side effect handlers
├── services/
│   └── incident-mock.service.ts   # Mock API with BehaviorSubject
├── components/
│   ├── incident-list.component.ts # Dashboard with card grid
│   ├── filter.component.ts        # Search + severity/status filters
│   ├── stats-header.component.ts  # Incident count stats
│   ├── add-incident.component.ts  # Reactive form for new incidents
│   └── incident-details.component.ts # Detail view with status update
├── app.routes.ts                  # Lazy-loaded routes
├── app.config.ts                  # Providers (Store, Effects, Router)
└── app.component.ts               # Root component
```

## Features Demonstrated

| Feature | Implementation |
|---|---|
| Standalone Components | All components use `standalone: true` |
| NgRx Store | Centralized state for incidents, loading, error |
| NgRx Effects | Async API calls decoupled from components |
| NgRx Selectors | Memoized `selectAllIncidents`, `selectIncidentById` |
| RxJS combineLatest | Multi-filter combining search + severity + status |
| RxJS debounceTime | 300ms debounced search input |
| BehaviorSubject | Mock API with simulated 500ms delay |
| Async Pipe | No manual subscriptions in components |
| OnPush Change Detection | All components use `ChangeDetectionStrategy.OnPush` |
| Lazy Loading | Routes use `loadComponent()` for code splitting |
| Reactive Forms | Form validation with `Validators.required`, `minLength` |
| CSS Grid | Responsive 3→2→1 column layout |
| TrackBy | Optimized `*ngFor` rendering |

## Routes

| Path | Component | Description |
|---|---|---|
| `/incidents` | IncidentListComponent | Dashboard with filters and stats |
| `/incidents/add` | AddIncidentComponent | Create new incident form |
| `/incidents/:id` | IncidentDetailsComponent | View/update incident details |
