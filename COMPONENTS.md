# Frontend Components Organization

## Struktur

```
frontend/
├── components/
│   ├── ui/              # Wiederverwendbare UI-Basis-Komponenten
│   │   ├── badge.tsx    # Status-Badges (success, error, warning, info)
│   │   ├── card.tsx     # Card-Container mit Header, Body, Footer
│   │   ├── input.tsx    # Input-Felder mit Label, Error-Handling
│   │   ├── select.tsx   # Dropdown-Selects
│   │   ├── stats.tsx    # Dashboard-Statistik-Karten
│   │   └── table.tsx    # Tabellen-Komponenten (Table, TableHeader, TableBody, etc.)
│   │
│   ├── layout/          # Layout-Komponenten
│   │   └── dashboard-layout.tsx  # Haupt-Dashboard mit Sidebar-Navigation
│   │
│   └── Button.tsx       # Legacy Button-Komponente (kann migriert werden)
│
├── lib/
│   ├── api-client.ts    # Backend API-Client (GET, POST, PUT, DELETE)
│   └── api-hooks.ts     # React Hooks für API-Calls (useEvents, useExecutions, etc.)
│
├── types/
│   ├── api.ts           # TypeScript Typen für API-Responses
│   └── index.ts         # Export für alle Types
│
└── Misc/
    ├── ui_blocks/       # Tailwind UI Components (Referenz-Bibliothek)
    └── tailwind-book/   # Tailwind CSS Dokumentation
```

## Komponenten-Verwendung

### Dashboard Layout

Alle Dashboard-Seiten sollten das `DashboardLayout` verwenden:

```tsx
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function MyPage() {
  return <DashboardLayout>{/* Dein Content */}</DashboardLayout>;
}
```

### UI Komponenten

#### Card

```tsx
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/card";

<Card>
  <CardHeader>
    <h2>Titel</h2>
  </CardHeader>
  <CardBody>
    <p>Content</p>
  </CardBody>
  <CardFooter>
    <button>Action</button>
  </CardFooter>
</Card>;
```

#### Table

```tsx
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Spalte 1</TableHead>
      <TableHead>Spalte 2</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Daten 1</TableCell>
      <TableCell>Daten 2</TableCell>
    </TableRow>
  </TableBody>
</Table>;
```

#### Badge

```tsx
import { Badge } from '@/components/ui/badge';

<Badge variant="success">Success</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>
```

#### Input & Select

```tsx
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';

<Input
  label="Email"
  placeholder="user@example.com"
  error="Invalid email"
  helperText="We'll never share your email"
/>

<Select
  label="Status"
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
  ]}
/>
```

### API Integration

#### Verwendung der API Hooks

```tsx
"use client";

import { useEvents } from "@/lib/api-hooks";

export default function EventsList() {
  const { events, loading, error } = useEvents(1, 10);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {events.map((event) => (
        <li key={event.event_id}>{event.entity}</li>
      ))}
    </ul>
  );
}
```

#### Verfügbare Hooks

- `useEvents(page, pageSize)` - Events mit Pagination
- `useExecutions(projectId?)` - Executions, optional gefiltert nach Project
- `useProjects(tenantId?)` - Projects, optional gefiltert nach Tenant
- `useStats()` - Dashboard-Statistiken

## Development Workflow

### Backend starten (Port 8080)

```bash
cd backend
go run ./cmd/geoperf serve --cors --cors-origins "http://localhost:3000" --addr :8080
```

### Frontend starten (Port 3000)

```bash
cd frontend
npm run dev
```

### Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_APP_NAME=Geoperf
```

## UI Blocks (Referenz-Bibliothek)

Die `Misc/ui_blocks/` enthalten über 300 vorgefertigte Komponenten aus Tailwind UI:

- **Forms:** Inputs, Selects, Textareas, File Uploads, Radio Buttons, etc.
- **Navigation:** Sidebars, Tabs, Breadcrumbs, Pagination, etc.
- **Data Display:** Tables, Lists, Stats, Descriptions, etc.
- **Layout:** Containers, Panels, Dividers, Section Headers, etc.
- **Feedback:** Alerts, Notifications, Progress Bars, etc.

**Verwendung:** Komponenten aus `ui_blocks/` können als Vorlage für neue Features dienen. Code kopieren, anpassen und in `components/` integrieren.

## Best Practices

1. **Komponentengröße:** Halte Komponenten klein und fokussiert
2. **TypeScript:** Nutze strikte Types aus `types/api.ts`
3. **Dark Mode:** Alle Komponenten unterstützen Dark Mode via Tailwind
4. **Accessibility:** Nutze semantisches HTML und ARIA-Labels
5. **Responsive:** Mobile-first Design mit Tailwind Breakpoints (sm, md, lg)
6. **API-Calls:** Nutze die `api-hooks.ts` statt direkter fetch-Calls

## Nächste Schritte

- [ ] Authentifizierung UI (Login, Logout, User Profile)
- [ ] Executions-Seite mit Details-View
- [ ] Projects-Management UI
- [ ] Analytics-Dashboard mit Charts
- [ ] Settings-Seite
- [ ] Real-time Updates via WebSockets
- [ ] Error Boundaries
- [ ] Loading States & Skeleton Screens
