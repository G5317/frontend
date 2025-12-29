// API hooks für React-Komponenten
'use client';

import { useState, useEffect } from 'react';
import { api } from './api-client';
import { Event, EventsResponse, Execution, Project, StatsData, Citation, Mention } from '@/types/api';

export function useEvents(page = 1, pageSize = 10) {
  const [events, setEvents] = useState<Event[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        const response = await api.get<EventsResponse>(
          `/api/v1/events?page=${page}&page_size=${pageSize}`
        );
        setEvents(response.events);
        setTotal(response.total);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch events'));
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, [page, pageSize]);

  return { events, total, loading, error };
}

export function useExecutions(tenantId: string, projectId?: string, limit = 50, offset = 0) {
  const [executions, setExecutions] = useState<Execution[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchExecutions() {
      try {
        setLoading(true);
        let url = `/analytics/executions?tenant_id=${tenantId}&limit=${limit}&offset=${offset}`;
        if (projectId) {
          url += `&project_id=${projectId}`;
        }
        const response = await api.get<{ data: Execution[]; total: number; has_more: boolean }>(url);
        setExecutions(response.data);
        setTotal(response.total);
        setHasMore(response.has_more);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch executions'));
      } finally {
        setLoading(false);
      }
    }

    fetchExecutions();
  }, [tenantId, projectId, limit, offset]);

  return { executions, total, hasMore, loading, error };
}

export function useProjects(tenantId?: string) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        const url = tenantId
          ? `/api/v1/projects?tenant_id=${tenantId}`
          : '/api/v1/projects';
        const response = await api.get<{ projects: Project[] }>(url);
        setProjects(response.projects);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch projects'));
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, [tenantId]);

  return { projects, loading, error };
}

export function useStats() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        const response = await api.get<StatsData>('/api/v1/stats');
        setStats(response);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch stats'));
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  return { stats, loading, error };
}

export function useCitations(tenantId: string, projectId?: string, brandId?: string, limit = 50, offset = 0) {
  const [citations, setCitations] = useState<Citation[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchCitations() {
      try {
        setLoading(true);
        let url = `/analytics/citations?tenant_id=${tenantId}&limit=${limit}&offset=${offset}`;
        if (projectId) {
          url += `&project_id=${projectId}`;
        }
        if (brandId) {
          url += `&brand_id=${brandId}`;
        }
        const response = await api.get<{ data: Citation[]; total: number; has_more: boolean }>(url);
        setCitations(response.data);
        setTotal(response.total);
        setHasMore(response.has_more);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch citations'));
      } finally {
        setLoading(false);
      }
    }

    fetchCitations();
  }, [tenantId, projectId, brandId, limit, offset]);

  return { citations, total, hasMore, loading, error };
}

export function useMentions(tenantId: string, projectId?: string, brandId?: string, limit = 50, offset = 0) {
  const [mentions, setMentions] = useState<Mention[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchMentions() {
      try {
        setLoading(true);
        let url = `/analytics/mentions?tenant_id=${tenantId}&limit=${limit}&offset=${offset}`;
        if (projectId) {
          url += `&project_id=${projectId}`;
        }
        if (brandId) {
          url += `&brand_id=${brandId}`;
        }
        const response = await api.get<{ data: Mention[]; total: number; has_more: boolean }>(url);
        setMentions(response.data);
        setTotal(response.total);
        setHasMore(response.has_more);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch mentions'));
      } finally {
        setLoading(false);
      }
    }

    fetchMentions();
  }, [tenantId, projectId, brandId, limit, offset]);

  return { mentions, total, hasMore, loading, error };
}
