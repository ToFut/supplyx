export interface SupplierScore {
  overall: number;
  quality: number;
  price: number;
  delivery: number;
  sustainability: number;
  reliability: number;
  innovation: number;
}

export interface ESGRating {
  environmental: number;
  social: number;
  governance: number;
  certifications: string[];
  lastAuditDate: string;
  carbonFootprint?: number;
  sustainabilityScore: number;
}

export interface FinancialHealth {
  creditScore: string;
  revenue: string;
  yearsInBusiness: number;
  financialRating: 'AAA' | 'AA' | 'A' | 'BBB' | 'BB' | 'B' | 'C';
  insuranceCoverage: string;
  paymentTerms: string;
}

export interface SupplierPerformance {
  onTimeDelivery: number;
  qualityScore: number;
  responseTime: string;
  defectRate: number;
  completedProjects: number;
  averageRating: number;
  totalReviews: number;
}

export interface PreviousProject {
  id: string;
  name: string;
  client: string;
  value: string;
  completionDate: string;
  rating: number;
  images?: string[];
  reference?: {
    name: string;
    title: string;
    contact: string;
    verified: boolean;
  };
}

export interface SupplierCapacity {
  currentUtilization: number;
  maxCapacity: string;
  availableSlots: number;
  nextAvailableDate: string;
  productionLeadTime: string;
  rushOrderCapable: boolean;
}

export interface PriceAnalytics {
  currentPrice: string;
  priceHistory: Array<{ date: string; price: number }>;
  priceLevel: number;
  competitiveness: 'Very Competitive' | 'Competitive' | 'Average' | 'Premium';
  volumeDiscounts: Array<{ quantity: number; discount: number }>;
  pricePrediction?: {
    nextMonth: number;
    trend: 'up' | 'down' | 'stable';
    confidence: number;
  };
}

export interface TeamVote {
  userId: string;
  userName: string;
  rating: number;
  comment?: string;
  timestamp: string;
  role: string;
}

export interface Supplier {
  id: string;
  name: string;
  logo?: string;
  website?: string;
  description?: string;
  
  // Scoring & Matching
  matchPercent: number;
  aiScore: SupplierScore;
  recommendationReason?: string;
  
  // Pricing & Analytics
  pricing: PriceAnalytics;
  
  // Performance Metrics
  performance: SupplierPerformance;
  
  // Capacity & Availability
  capacity: SupplierCapacity;
  
  // Location & Logistics
  location: {
    country: string;
    city: string;
    distance: string;
    shippingZones: string[];
    warehouses: number;
  };
  
  // Certifications & Compliance
  certifications: string[];
  esgRating: ESGRating;
  financialHealth: FinancialHealth;
  
  // Portfolio & References
  previousProjects: PreviousProject[];
  specializations: string[];
  industries: string[];
  
  // Team Collaboration
  teamVotes?: TeamVote[];
  averageTeamRating?: number;
  
  // Documentation
  hasBrochure: boolean;
  hasARShowroom?: boolean;
  documents?: Array<{
    type: 'brochure' | 'catalog' | 'certification' | 'insurance' | 'contract';
    name: string;
    url: string;
  }>;
  
  // Risk Assessment
  riskLevel: 'Low' | 'Medium' | 'High';
  riskFactors?: string[];
  
  // Contact & Communication
  contacts?: Array<{
    name: string;
    role: string;
    email: string;
    phone: string;
    preferred: boolean;
  }>;
  
  // Metadata
  verifiedDate?: string;
  lastUpdated: string;
  tags?: string[];
}

export interface ScenarioModel {
  id: string;
  name: string;
  description: string;
  suppliers: string[];
  totalCost: string;
  totalLeadTime: string;
  riskScore: number;
  pros: string[];
  cons: string[];
  recommended: boolean;
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: SupplierFilters;
  createdAt: string;
  alertEnabled: boolean;
  alertFrequency?: 'daily' | 'weekly' | 'monthly';
  lastAlertSent?: string;
}

export interface SupplierFilters {
  categories?: string[];
  zones?: string[];
  products?: string[];
  priceRange?: { min: number; max: number };
  leadTime?: { max: number; unit: 'days' | 'weeks' | 'months' };
  distance?: { max: number; unit: 'km' | 'miles' };
  certifications?: string[];
  minRating?: number;
  minESGScore?: number;
  financialRating?: string[];
  capacity?: { min: number };
  specializations?: string[];
  riskLevel?: ('Low' | 'Medium' | 'High')[];
}

export interface BulkComparisonConfig {
  categories: Array<{
    id: string;
    name: string;
    products: string[];
    zones: string[];
    selected: boolean;
  }>;
  comparisonMetrics: Array<{
    metric: string;
    weight: number;
    enabled: boolean;
  }>;
  maxSuppliersPerCategory: number;
}