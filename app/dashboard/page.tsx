import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Stats } from '@/components/ui/stats';
import { Card, CardHeader, CardBody } from '@/components/ui/card';

export default function DashboardPage() {
  const stats = [
    { name: 'Total Events', value: '12,543', change: '+12.5%', changeType: 'increase' as const },
    { name: 'Active Executions', value: '2,847', change: '+4.3%', changeType: 'increase' as const },
    { name: 'Active Projects', value: '24', change: '+2', changeType: 'increase' as const },
    { name: 'Success Rate', value: '98.2%', change: '+0.8%', changeType: 'increase' as const },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Übersicht über Ihre Geoperf Analytics
          </p>
        </div>

        <Stats stats={stats} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Events</h2>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-400">
                Monitor and track audit events in real-time
              </p>
              <div className="mt-4">
                <a
                  href="/dashboard/events"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  View all events →
                </a>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Execution Pipeline</h2>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-400">
                Track and analyze execution performance
              </p>
              <div className="mt-4">
                <a
                  href="/dashboard/executions"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  View executions →
                </a>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Projects</h2>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your analytics projects
              </p>
              <div className="mt-4">
                <a
                  href="/dashboard/projects"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  View projects →
                </a>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Analytics</h2>
            </CardHeader>
            <CardBody>
              <p className="text-gray-600 dark:text-gray-400">
                Deep insights into your data
              </p>
              <div className="mt-4">
                <a
                  href="/dashboard/analytics"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  View analytics →
                </a>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
