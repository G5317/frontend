// Type definitions für das Geoperf Event-System

export interface Event {
  event_id: string;
  correlation_id: string;
  causation_id: string;
  tenant_id: string;
  user_id: string;
  project_id: string;
  timestamp: string;
  entity: EntityType;
  op_type: OperationType;
  payload: Record<string, unknown>;
}

export type EntityType =
  | 'TENANT'
  | 'PROJECT'
  | 'EXECUTION'
  | 'CITATION'
  | 'MENTION'
  | 'SCHEDULE'
  | 'PROMPT'
  | 'BRAND'
  | 'AUTHZ_TUPLE'
  | 'USER'
  | 'API_KEY'
  | 'WEBHOOK'
  | 'INTEGRATION'
  | 'EXPORT'
  | 'BILLING_SUBSCRIPTION'
  | 'BILLING_USAGE';

export type OperationType = 'CREATE' | 'UPDATE' | 'DELETE' | 'EXECUTE';

export interface EventsResponse {
  events: Event[];
  total: number;
  page: number;
  page_size: number;
}

export interface Execution {
  event_id: string;
  timestamp: string;
  tenant_id: string;
  project_id: string;
  user_id: string;
  correlation_id: string;
  op_type: string;
  execution_id: string;
  prompt_id?: string;
  schedule_id?: string;
  status: string;
  model_used?: string;
  tokens_used?: number;
  latency_ms?: number;
  results_count?: number;
  raw_response_hash?: string;
  error_code?: string;
  error_message?: string;
}

export type ExecutionStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface Project {
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface StatsData {
  total_events: number;
  active_executions: number;
  active_projects: number;
  success_rate: number;
}

export interface Citation {
  event_id: string;
  timestamp: string;
  tenant_id: string;
  project_id: string;
  user_id: string;
  correlation_id: string;
  citation_id: string;
  execution_id: string;
  prompt_id: string;
  brand_id: string;
  url: string;
  url_domain: string;
  url_type: string;
  source_type: string;
  citation_position: number;
  citation_sentiment_score: number;
  citation_context: string;
}

export interface Mention {
  event_id: string;
  timestamp: string;
  tenant_id: string;
  project_id: string;
  user_id: string;
  correlation_id: string;
  mention_id: string;
  execution_id: string;
  prompt_id: string;
  brand_id: string;
  brand_position: number;
  brand_sentiment_score: number;
  mention_count: number;
}
