'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardBody } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Stats } from '@/components/ui/stats';

// Mock data - später durch API ersetzen
const mockProjects = [
  {
    id: '1',
    projectId: 'project-456',
    name: 'Brand Tracker EMEA',
    tenantId: 'tenant-123',
    status: 'ACTIVE',
    executions: 1247,
    lastExecution: '2025-12-28T10:30:00Z',
    successRate: 99.2,
  },
  {
    id: '2',
    projectId: 'project-789',
    name: 'SERP Analytics US',
    tenantId: 'tenant-123',
    status: 'ACTIVE',
    executions: 856,
    lastExecution: '2025-12-28T10:20:00Z',
    successRate: 97.8,
  },
  {
    id: '3',
    projectId: 'project-321',
    name: 'Competitor Analysis',
    tenantId: 'tenant-456',
    status: 'PAUSED',
    executions: 423,
    lastExecution: '2025-12-27T15:45:00Z',
    successRate: 98.5,
  },
  {
    id: '4',
    projectId: 'project-654',
    name: 'Local Search Monitoring',
    tenantId: 'tenant-123',
    status: 'ACTIVE',
    executions: 344,
    lastExecution: '2025-12-28T09:15:00Z',
    successRate: 96.9,
  },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState('');

  const filteredProjects = mockProjects.filter((project) => {
    return (
      search === '' ||
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.projectId.toLowerCase().includes(search.toLowerCase())
    );
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'success';
      case 'PAUSED':
        return 'warning';
      case 'INACTIVE':
        return 'default';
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

  const stats = [
    { name: 'Active Projects', value: '24', change: '+2', changeType: 'increase' as const },
    { name: 'Total Executions', value: '12.5K', change: '+8.2%', changeType: 'increase' as const },
    { name: 'Avg Success Rate', value: '98.2%', change: '+0.5%', changeType: 'increase' as const },
    { name: 'Paused Projects', value: '3', change: '-1', changeType: 'decrease' as const },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Manage and monitor your analytics projects
          </p>
        </div>

        <Stats stats={stats} />

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">All Projects</h2>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Input
                  id="project-search"
                  name="search"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-64"
                />
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium">
                  + New Project
                </button>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProjects.map((project) => (
                <Card key={project.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {project.name}
                        </h3>
                        <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                          {project.projectId}
                        </p>
                      </div>
                      <Badge variant={getStatusBadgeVariant(project.status)}>{project.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardBody>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Executions</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {project.executions.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Success Rate</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {project.successRate}%
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Last Execution</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatTimestamp(project.lastExecution)}
                        </span>
                      </div>
                      <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                        <a
                          href={`/dashboard/projects/${project.projectId}`}
                          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                        >
                          View details →
                        </a>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
            {filteredProjects.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No projects found matching your criteria
              </div>
            )}
          </CardBody>
        </Card>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Showing {filteredProjects.length} of {mockProjects.length} projects</span>
        </div>
      </div>
    </DashboardLayout>
  );
}
