'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardBody } from '@/components/ui/card';
import { Stats } from '@/components/ui/stats';
import { Select } from '@/components/ui/select';
import { useState } from 'react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d');

  const timeRangeOptions = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
  ];

  const stats = [
    { name: 'Total Events', value: '12,543', change: '+12.5%', changeType: 'increase' as const },
    { name: 'Citations', value: '45,678', change: '+18.2%', changeType: 'increase' as const },
    { name: 'Mentions', value: '23,456', change: '+9.7%', changeType: 'increase' as const },
    { name: 'Avg Response Time', value: '2.4s', change: '-0.3s', changeType: 'decrease' as const },
  ];

  const topProjects = [
    { name: 'Brand Tracker EMEA', events: 5234, change: '+15%' },
    { name: 'SERP Analytics US', events: 3456, change: '+8%' },
    { name: 'Competitor Analysis', events: 2145, change: '+22%' },
    { name: 'Local Search Monitoring', events: 1708, change: '+5%' },
  ];

  const eventsByType = [
    { type: 'EXECUTION', count: 4234, percentage: 34 },
    { type: 'CITATION', count: 3456, percentage: 28 },
    { type: 'MENTION', count: 2876, percentage: 23 },
    { type: 'PROJECT', count: 1234, percentage: 10 },
    { type: 'OTHER', count: 743, percentage: 5 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Deep insights into your data and performance metrics
            </p>
          </div>
          <Select
            id="time-range"
            name="timeRange"
            options={timeRangeOptions}
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="w-48"
          />
        </div>

        <Stats stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Top Projects by Activity
              </h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {topProjects.map((project, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-400 dark:text-gray-600">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {project.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {project.events.toLocaleString()} events
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      {project.change}
                    </span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Events by Type
              </h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {eventsByType.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.type}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {item.count.toLocaleString()} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full transition-all"
                        style={{ width: `${item.percentage}%` } as React.CSSProperties}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Performance Overview
              </h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Avg Execution Time</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">2.4s</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-3/4" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Success Rate</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">98.2%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-[98%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Error Rate</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">1.8%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full w-[2%]" />
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                System Health
              </h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      ClickHouse
                    </span>
                  </div>
                  <span className="text-xs text-green-600 dark:text-green-400">Operational</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Postgres
                    </span>
                  </div>
                  <span className="text-xs text-green-600 dark:text-green-400">Operational</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      API Server
                    </span>
                  </div>
                  <span className="text-xs text-green-600 dark:text-green-400">Operational</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Cache Layer
                    </span>
                  </div>
                  <span className="text-xs text-yellow-600 dark:text-yellow-400">Degraded</span>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
