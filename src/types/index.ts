export interface Project {
  id: string;
  name: string;
  description: string;
  client: string;
  location: string;
  currentStage: string;
  progress: number;
  startDate: Date;
  expectedCompletion: Date;
  budget: number;
  spent: number;
  savings: number;
  itemCount: number;
  supplierCount: number;
  status: 'active' | 'completed' | 'on-hold' | 'planning';
  thumbnail?: string;
  lastActivity: Date;
  team: string[];
  priority: 'high' | 'medium' | 'low';
  category: string;
  metrics?: {
    totalItems?: number;
    processedItems?: number;
    pendingApprovals?: number;
    activeSuppliers?: number;
    completedOrders?: number;
    defectsReported?: number;
  };
  alerts?: {
    count: number;
    critical: number;
    warnings: number;
    info: number;
  };
}

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'miami-beach-hotel',
    name: 'Miami Beach Hotel Renovation',
    description: 'Complete renovation of 250-room luxury beachfront property',
    client: 'Luxury Hotels International',
    location: 'Miami Beach, FL',
    currentStage: 'supplier-comparison',
    progress: 45,
    startDate: new Date('2024-01-15'),
    expectedCompletion: new Date('2024-06-30'),
    budget: 12500000,
    spent: 4750000,
    savings: 485000,
    itemCount: 3247,
    supplierCount: 18,
    status: 'active',
    lastActivity: new Date(),
    team: ['John Smith', 'Sarah Lee', 'Mike Johnson'],
    priority: 'high',
    category: 'Hospitality',
    thumbnail: '🏖️',
    metrics: {
      totalItems: 3247,
      processedItems: 1462,
      pendingApprovals: 234,
      activeSuppliers: 18,
      completedOrders: 567,
      defectsReported: 12
    },
    alerts: {
      count: 3,
      critical: 1,
      warnings: 2,
      info: 0
    }
  },
  // ... other projects
];