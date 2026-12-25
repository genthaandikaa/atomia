export interface HealthStatus {
  status: string;
  app: string;
  version: string;
  database_connected: boolean;
  demo_mode: boolean;
  timestamp: string;
}
