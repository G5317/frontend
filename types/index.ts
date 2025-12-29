// Common TypeScript types for the application

export interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
}

export interface Tenant {
  id: string;
  name: string;
  createdAt: string;
}

export interface Project {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  createdAt: string;
}

export interface Event {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  timestamp: string;
}

export interface Execution {
  id: string;
  projectId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt: string;
  completedAt?: string;
}
