'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardBody } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useExecutions } from '@/lib/api-hooks';

// Test tenant ID - in production würde dies aus dem Auth-Context kommen
const TEST_TENANT_ID = '880e8400-e29b-41d4-a716-446655440001';

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [entityFilter, setEntityFilter] = useState('all');
  
  // Lade echte Execution-Events vom Backend
  const { executions, total, loading, error } = useExecutions(TEST_TENANT_ID, undefined, 50, 0);

  const entityOptions = [
    { value: 'all', label: 'All Entities' },
    { value: 'EXECUTION', label: 'Execution' },
    { value: 'CITATION', label: 'Citation' },
    { value: 'MENTION', label: 'Mention' },
  ];

  // Konvertiere Executions zu Event-Format für die Anzeige
  const events = executions.map((exec) => ({
    id: exec.event_id,
    eventId: exec.event_id,
    entity: 'EXECUTION',
    opType: exec.op_type,
    tenantId: exec.tenant_id,
    projectId: exec.project_id,
    timestamp: exec.timestamp,
  }));

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      search === '' ||
      event.eventId.toLowerCase().includes(search.toLowerCase()) ||
      event.entity.toLowerCase().includes(search.toLowerCase());
    const matchesEntity = entityFilter === 'all' || event.entity === entityFilter;
    return matchesSearch && matchesEntity;
  });

  const getOpTypeBadgeVariant = (opType: string) => {
    switch (opType) {
      case 'CREATE':
        return 'success';
      case 'UPDATE':
        return 'info';
      case 'DELETE':
        return 'error';
      default:
        return 'default';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('de-DE', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-600 dark:text-gray-400">Loading events...</div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-red-600 dark:text-red-400">Error: {error.message}</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Events</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Monitor and track all audit events across your platform
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Event Log</h2>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Input
                  id="event-search"
                  name="search"
                  placeholder="Search events..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-64"
                />
                <Select
                  id="entity-filter"
                  name="entityFilter"
                  options={entityOptions}
                  value={entityFilter}
                  onChange={(e) => setEntityFilter(e.target.value)}
                  className="w-full sm:w-48"
                />
              </div>
            </div>
          </CardHeader>
          <CardBody className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event ID</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Operation</TableHead>
                  <TableHead>Project ID</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-mono text-xs">{event.eventId.slice(0, 8)}...</TableCell>
                    <TableCell>
                      <Badge variant="default">{event.entity}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getOpTypeBadgeVariant(event.opType)}>{event.opType}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{event.projectId}</TableCell>
                    <TableCell>{formatTimestamp(event.timestamp)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredEvents.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No events found matching your criteria
              </div>
            )}
          </CardBody>
        </Card>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Showing {filteredEvents.length} of {total} events (loaded from backend)</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50">
              Previous
            </button>
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
