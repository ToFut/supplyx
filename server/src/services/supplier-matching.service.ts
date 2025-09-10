import User from '../models/User.model';
import Project from '../models/Project.model';

interface SupplierCapability {
  categories: string[];
  maxOrderValue: number;
  leadTime: number;
  location: {
    city: string;
    state: string;
    country: string;
  };
  certifications: string[];
  specialties: string[];
}

interface SupplierMatch {
  supplierId: string;
  supplier: any;
  matchScore: number;
  items: Array<{
    itemId: string;
    item: string;
    category: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    availability: Date;
  }>;
  totalValue: number;
  leadTime: number;
  location: string;
  certifications: string[];
}

export class SupplierMatchingService {
  
  async findMatchingSuppliers(projectId: string): Promise<SupplierMatch[]> {
    const project = await Project.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    // Get all suppliers
    const suppliers = await User.find({ role: 'supplier', isActive: true });
    
    const matches: SupplierMatch[] = [];

    for (const supplier of suppliers) {
      const match = await this.calculateSupplierMatch(project, supplier);
      if (match.matchScore > 50) { // Only include suppliers with >50% match
        matches.push(match);
      }
    }

    // Sort by match score (highest first)
    return matches.sort((a, b) => b.matchScore - a.matchScore);
  }

  private async calculateSupplierMatch(project: any, supplier: any): Promise<SupplierMatch> {
    // Get supplier capabilities (in a real app, this would come from a supplier profile)
    const capabilities = this.getSupplierCapabilities(supplier);
    
    let totalMatchScore = 0;
    let matchedItemsCount = 0;
    const matchedItems: any[] = [];
    let totalValue = 0;

    // Analyze each extracted item
    for (const item of project.extractedItems) {
      const itemMatch = this.matchItemToSupplier(item, capabilities, supplier);
      
      if (itemMatch.canSupply) {
        matchedItems.push({
          itemId: item._id || `item-${matchedItems.length}`,
          item: item.item,
          category: item.category,
          quantity: item.quantity,
          unitPrice: itemMatch.price,
          totalPrice: itemMatch.price * item.quantity,
          availability: itemMatch.availability
        });
        
        totalValue += itemMatch.price * item.quantity;
        totalMatchScore += itemMatch.matchScore;
        matchedItemsCount++;
      }
    }

    // Calculate overall match score
    const categoryMatch = this.calculateCategoryMatch(project.extractedItems, capabilities.categories);
    const locationMatch = this.calculateLocationMatch(project.location, capabilities.location);
    const capacityMatch = this.calculateCapacityMatch(totalValue, capabilities.maxOrderValue);
    
    const overallScore = Math.round(
      (totalMatchScore / project.extractedItems.length) * 0.4 + // Item matching 40%
      categoryMatch * 0.3 + // Category coverage 30%
      locationMatch * 0.2 + // Location proximity 20%
      capacityMatch * 0.1   // Capacity match 10%
    );

    return {
      supplierId: supplier._id.toString(),
      supplier: {
        name: supplier.name,
        company: supplier.company,
        email: supplier.email,
        phone: supplier.phone
      },
      matchScore: overallScore,
      items: matchedItems,
      totalValue,
      leadTime: capabilities.leadTime,
      location: `${capabilities.location.city}, ${capabilities.location.state}`,
      certifications: capabilities.certifications
    };
  }

  private getSupplierCapabilities(supplier: any): SupplierCapability {
    // In a real application, this would come from a supplier profile database
    // For demo purposes, we'll generate realistic capabilities based on company name
    
    const companyName = supplier.company.toLowerCase();
    
    if (companyName.includes('global') || companyName.includes('hospitality')) {
      return {
        categories: ['Beds', 'Seating', 'Tables', 'Case Goods', 'Lighting'],
        maxOrderValue: 2000000,
        leadTime: 18,
        location: { city: 'Miami', state: 'FL', country: 'USA' },
        certifications: ['Hurricane Certified', 'Hospitality Grade', 'Fire Retardant'],
        specialties: ['Hotel Furniture', 'Bulk Orders', 'Custom Finishes']
      };
    }
    
    if (companyName.includes('coastal') || companyName.includes('contract')) {
      return {
        categories: ['Outdoor', 'Seating', 'Tables', 'Lighting'],
        maxOrderValue: 1000000,
        leadTime: 20,
        location: { city: 'Fort Lauderdale', state: 'FL', country: 'USA' },
        certifications: ['Salt Corrosion Resistant', 'Outdoor Rated', 'UV Protected'],
        specialties: ['Outdoor Furniture', 'Marine Grade', 'Weather Resistant']
      };
    }
    
    // Default capabilities for other suppliers
    return {
      categories: ['Seating', 'Tables', 'Case Goods'],
      maxOrderValue: 500000,
      leadTime: 24,
      location: { city: 'Atlanta', state: 'GA', country: 'USA' },
      certifications: ['ISO 9001', 'GREENGUARD'],
      specialties: ['Commercial Furniture', 'Office Solutions']
    };
  }

  private matchItemToSupplier(item: any, capabilities: SupplierCapability, supplier: any) {
    const canSupply = capabilities.categories.includes(item.category);
    
    if (!canSupply) {
      return { canSupply: false, matchScore: 0, price: 0, availability: new Date() };
    }

    // Calculate match score based on item specifics
    let matchScore = 70; // Base score for category match

    // Adjust based on specifications
    if (item.specifications) {
      if (item.category === 'Outdoor' && capabilities.specialties.includes('Weather Resistant')) {
        matchScore += 20;
      }
      if (item.room === 'Guest Room' && capabilities.specialties.includes('Hotel Furniture')) {
        matchScore += 15;
      }
    }

    // Calculate pricing (simplified algorithm)
    const price = this.calculateItemPrice(item, capabilities);
    
    // Calculate availability
    const availability = new Date();
    availability.setDate(availability.getDate() + capabilities.leadTime * 7); // Convert weeks to days

    return {
      canSupply: true,
      matchScore: Math.min(matchScore, 100),
      price,
      availability
    };
  }

  private calculateItemPrice(item: any, capabilities: SupplierCapability): number {
    // Simplified pricing algorithm
    const basePrices: Record<string, number> = {
      'Beds': 800,
      'Seating': 300,
      'Tables': 400,
      'Case Goods': 600,
      'Lighting': 200,
      'Outdoor': 350
    };

    let basePrice = basePrices[item.category] || 250;
    
    // Adjust for quantity (bulk discounts)
    if (item.quantity > 100) {
      basePrice *= 0.85; // 15% bulk discount
    } else if (item.quantity > 50) {
      basePrice *= 0.92; // 8% bulk discount
    }

    // Adjust for specifications
    if (item.specifications) {
      if (item.specifications.material === 'Leather') basePrice *= 1.5;
      if (item.specifications.material === 'Oak Wood') basePrice *= 1.3;
      if (item.specifications.brand && item.specifications.brand.includes('Herman Miller')) {
        basePrice *= 2.0;
      }
    }

    return Math.round(basePrice);
  }

  private calculateCategoryMatch(items: any[], supplierCategories: string[]): number {
    const projectCategories = [...new Set(items.map(item => item.category))];
    const matchedCategories = projectCategories.filter(cat => supplierCategories.includes(cat));
    
    return Math.round((matchedCategories.length / projectCategories.length) * 100);
  }

  private calculateLocationMatch(projectLocation: any, supplierLocation: any): number {
    if (!projectLocation || !supplierLocation) return 50; // Default score

    // Simple state-based matching
    if (projectLocation.state === supplierLocation.state) {
      return 100; // Same state
    }
    
    // Regional matching logic could be more sophisticated
    const sameRegionStates = {
      'FL': ['GA', 'AL', 'SC', 'NC'],
      'CA': ['NV', 'AZ', 'OR'],
      'NY': ['NJ', 'CT', 'PA', 'MA']
    };

    const projectState = projectLocation.state;
    const supplierState = supplierLocation.state;

    if (sameRegionStates[projectState]?.includes(supplierState) ||
        sameRegionStates[supplierState]?.includes(projectState)) {
      return 75; // Same region
    }

    return 25; // Different region
  }

  private calculateCapacityMatch(orderValue: number, maxOrderValue: number): number {
    if (orderValue > maxOrderValue) {
      return 20; // Order too large
    }
    
    const ratio = orderValue / maxOrderValue;
    
    if (ratio > 0.8) return 60; // Very large order (might strain capacity)
    if (ratio > 0.5) return 100; // Good fit
    if (ratio > 0.1) return 80; // Smaller order
    
    return 40; // Very small order (might not be priority)
  }
}