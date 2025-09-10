export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  permissions?: string[];
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Exchange {
  id: string;
  name: string;
  exchangeName: string;
  description?: string;
  exchangeNumber: string;
  clientId: string;
  coordinatorId?: string;
  coordinator?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  client?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  status: 'PENDING' | 'EXCHANGE_CREATED' | 'REL_CLOSED' | 'FUNDS_RECEIVED' | 'PROPERTY_IDENTIFIED' | 'UNDER_CONTRACT' | 'EXCHANGE_COMPLETED' | 'EXCHANGE_FAILED' | 'CLOSEOUT_ARCHIVED';
  priority: string;
  exchangeType: string;
  identificationDeadline?: string;
  exchangeDeadline?: string;
  progress?: number;
  participants?: Array<{
    id: string;
    user_id: string;
    display_name: string;
    role: 'client' | 'coordinator' | 'attorney' | 'accountant' | 'agent' | 'lender' | 'title_company' | 'other' | 'escrow_officer' | 'seller' | 'buyer';
    email?: string;
    phone?: string;
    permissions?: string[];
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate?: string;
  assignedTo?: string;
  exchangeId?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  content: string;
  exchangeId: string;
  userId: string;
  createdAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  exchangeId: string;
  uploadedBy: string;
  createdAt: string;
  metadata?: Record<string, any>;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  userId: string;
  changes: Record<string, any>;
  createdAt: string;
}

export interface SyncLog {
  id: string;
  type: string;
  status: 'SUCCESS' | 'FAILED' | 'IN_PROGRESS';
  details: Record<string, any>;
  startedAt: string;
  completedAt?: string;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresAt: string;
}


