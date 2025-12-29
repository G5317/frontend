'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardBody } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Stats } from '@/components/ui/stats';
import { useExecutions } from '@/lib/api-hooks';

// Test tenant ID - in production würde dies aus dem Auth-Context kommen
const TEST_TENANT_ID = '880e8400-e29b-41d4-a716-446655440001';

export default function ExecutionsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Lade echte Execution-Daten vom Backend
  const { executions, total, loading, error } = useExecutions(TEST_TENANT_ID, undefined, 50, 0);

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'COMPLETED', label: 'Completed' },
    { value: 'RUNNING', label: 'Running' },
    { value: 'FAILED', label: 'Failed' },
    { value: 'PENDING', label: 'Pending' },
  ];

  const filteredExecutions = executions.filter((execution) => {
    const matchesSearch =
      search === '' ||
      execution.event_id.toLowerCase().includes(search.toLowerCase()) ||
      execution.project_id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || execution.op_type === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'success';
      case 'RUNNING':
        return 'info';
      case 'FAILED':
        return 'error';
      case 'PENDING':
        return 'warning';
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
          <div className="text-gray-600 dark:text-gray-400">Loading executions...</div>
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

  const stats = [
    { name: 'Total Executions', value: total.toString(), change: '+4.3%', changeType: 'increase' as const },
    { name: 'Success Rate', value: '98.2%', change: '+0.8%', changeType: 'increase' as const },
    { name: 'Avg Duration', value: '2.4s', change: '-0.2s', changeType: 'decrease' as const },
    { name: 'Active Now', value: executions.filter(e => e.op_type === 'CREATE').length.toString(), change: '+3', changeType: 'increase' as const },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Executions</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Track and analyze execution performance across your projects
          </p>
        </div>

        <Stats stats={stats} />

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Execution History</h2>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Input
                  id="execution-search"
                  name="search"
                  placeholder="Search executions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-64"
                />
                <Select
                  id="status-filter"
                  name="statusFilter"
                  options={statusOptions}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full sm:w-48"
                />
              </div>
            </div>
          </CardHeader>
          <CardBody className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Execution ID</TableHead>
                  <TableHead>Project ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Citations</TableHead>
                  <TableHead>Mentions</TableHead>
                  <TableHead>Start Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExecutions.map((execution) => (
                  <TableRow key={execution.event_id}>
                    <TableCell className="font-mono text-xs">{execution.event_id.slice(0, 13)}...</TableCell>
                    <TableCell className="font-mono text-xs">{execution.project_id.slice(0, 13)}...</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(execution.op_type)}>{execution.op_type}</Badge>
                    </TableCell>
                    <TableCell>{execution.payload?.duration_ms ? `${execution.payload.duration_ms}ms` : 'N/A'}</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>{formatTimestamp(execution.timestamp)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredExecutions.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No executions found matching your criteria
              </div>
            )}
          </CardBody>
        </Card>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Showing {filteredExecutions.length} of {total} executions (loaded from backend)</span>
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
