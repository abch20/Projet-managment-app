export interface AuditLog {
  id: number;
  entityType: string;
  entityId: number;
  action: string;
  userId: string;
  timestamp: Date;
  details?: string;
}
