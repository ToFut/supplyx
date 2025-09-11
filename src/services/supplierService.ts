import { Supplier, SupplierScore, SupplierFilters, ScenarioModel, PriceAnalytics } from '../types/supplier';

export class SupplierScoringEngine {
  private weights = {
    quality: 0.25,
    price: 0.20,
    delivery: 0.20,
    sustainability: 0.15,
    reliability: 0.10,
    innovation: 0.10
  };

  calculateAIScore(supplier: Supplier, projectRequirements: any): SupplierScore {
    const baseScores = {
      quality: this.calculateQualityScore(supplier),
      price: this.calculatePriceScore(supplier),
      delivery: this.calculateDeliveryScore(supplier),
      sustainability: this.calculateSustainabilityScore(supplier),
      reliability: this.calculateReliabilityScore(supplier),
      innovation: this.calculateInnovationScore(supplier)
    };

    const overall = Object.entries(baseScores).reduce((sum, [key, value]) => {
      return sum + (value * this.weights[key as keyof typeof this.weights]);
    }, 0);

    return { overall: Math.round(overall), ...baseScores };
  }

  private calculateQualityScore(supplier: Supplier): number {
    const defectWeight = 0.3;
    const ratingWeight = 0.4;
    const certWeight = 0.3;

    const defectScore = Math.max(0, 100 - (supplier.performance.defectRate * 100));
    const ratingScore = (supplier.performance.averageRating / 5) * 100;
    const certScore = Math.min(100, supplier.certifications.length * 20);

    return Math.round(
      defectScore * defectWeight +
      ratingScore * ratingWeight +
      certScore * certWeight
    );
  }

  private calculatePriceScore(supplier: Supplier): number {
    const competitiveness = {
      'Very Competitive': 95,
      'Competitive': 85,
      'Average': 70,
      'Premium': 55
    };
    return competitiveness[supplier.pricing.competitiveness] || 70;
  }

  private calculateDeliveryScore(supplier: Supplier): number {
    return Math.round(supplier.performance.onTimeDelivery);
  }

  private calculateSustainabilityScore(supplier: Supplier): number {
    return Math.round(supplier.esgRating.sustainabilityScore);
  }

  private calculateReliabilityScore(supplier: Supplier): number {
    const utilizationScore = 100 - supplier.capacity.currentUtilization;
    const experienceScore = Math.min(100, supplier.financialHealth.yearsInBusiness * 5);
    const projectScore = Math.min(100, supplier.performance.completedProjects * 2);
    
    return Math.round((utilizationScore * 0.3 + experienceScore * 0.3 + projectScore * 0.4));
  }

  private calculateInnovationScore(supplier: Supplier): number {
    const hasAR = supplier.hasARShowroom ? 20 : 0;
    const specializationScore = Math.min(40, supplier.specializations.length * 10);
    const techAdoption = 40;
    
    return Math.round(hasAR + specializationScore + techAdoption);
  }

  generateRecommendation(supplier: Supplier, requirements: any): string {
    const score = supplier.aiScore.overall;
    
    if (score >= 90) {
      return `Highly recommended: Exceptional match with ${supplier.performance.completedProjects} successful projects and ${supplier.performance.onTimeDelivery}% on-time delivery rate.`;
    } else if (score >= 80) {
      return `Strong candidate: ${supplier.pricing.competitiveness} pricing with proven track record in ${supplier.specializations[0]}.`;
    } else if (score >= 70) {
      return `Good option: Reliable supplier with ${supplier.financialHealth.yearsInBusiness} years experience. Consider for ${supplier.capacity.rushOrderCapable ? 'urgent' : 'standard'} orders.`;
    } else {
      return `Alternative option: May be suitable for specific requirements. Review ${supplier.riskFactors?.join(', ')} before selection.`;
    }
  }
}

export class SupplierPredictionService {
  predictPricing(supplier: Supplier, months: number = 3): PriceAnalytics['pricePrediction'] {
    const history = supplier.pricing.priceHistory;
    if (history.length < 3) {
      return undefined;
    }

    const recentPrices = history.slice(-6).map(h => h.price);
    const avgChange = recentPrices.reduce((sum, price, i, arr) => {
      if (i === 0) return sum;
      return sum + ((price - arr[i - 1]) / arr[i - 1]);
    }, 0) / (recentPrices.length - 1);

    const lastPrice = recentPrices[recentPrices.length - 1];
    const predictedPrice = lastPrice * (1 + avgChange * months);

    return {
      nextMonth: Math.round(predictedPrice),
      trend: avgChange > 0.01 ? 'up' : avgChange < -0.01 ? 'down' : 'stable',
      confidence: Math.min(95, 60 + history.length * 5)
    };
  }

  predictDeliveryRisk(supplier: Supplier): number {
    const utilization = supplier.capacity.currentUtilization;
    const onTimeRate = supplier.performance.onTimeDelivery;
    const distance = parseFloat(supplier.location.distance);
    
    let risk = 0;
    
    if (utilization > 80) risk += 30;
    else if (utilization > 60) risk += 15;
    
    if (onTimeRate < 85) risk += 25;
    else if (onTimeRate < 95) risk += 10;
    
    if (distance > 3000) risk += 20;
    else if (distance > 1500) risk += 10;
    
    return Math.min(100, risk);
  }
}

export class ScenarioModeling {
  generateScenarios(suppliers: Supplier[], requirements: any): ScenarioModel[] {
    const scenarios: ScenarioModel[] = [];

    // Best Price Scenario
    const priceOptimized = this.optimizeByMetric(suppliers, 'price');
    scenarios.push({
      id: 'price-optimized',
      name: 'Cost-Optimized',
      description: 'Lowest total cost with acceptable quality',
      suppliers: priceOptimized.map(s => s.id),
      totalCost: this.calculateTotalCost(priceOptimized),
      totalLeadTime: this.calculateMaxLeadTime(priceOptimized),
      riskScore: this.calculateRiskScore(priceOptimized),
      pros: ['Lowest cost', 'Good for budget-conscious projects'],
      cons: ['May have longer lead times', 'Limited customization options'],
      recommended: false
    });

    // Best Quality Scenario
    const qualityOptimized = this.optimizeByMetric(suppliers, 'quality');
    scenarios.push({
      id: 'quality-optimized',
      name: 'Quality-First',
      description: 'Highest quality suppliers with proven track records',
      suppliers: qualityOptimized.map(s => s.id),
      totalCost: this.calculateTotalCost(qualityOptimized),
      totalLeadTime: this.calculateMaxLeadTime(qualityOptimized),
      riskScore: this.calculateRiskScore(qualityOptimized),
      pros: ['Exceptional quality', 'Minimal defects', 'Strong references'],
      cons: ['Higher cost', 'May have limited availability'],
      recommended: true
    });

    // Balanced Scenario
    const balanced = this.optimizeBalanced(suppliers);
    scenarios.push({
      id: 'balanced',
      name: 'Balanced Approach',
      description: 'Optimal mix of quality, price, and delivery',
      suppliers: balanced.map(s => s.id),
      totalCost: this.calculateTotalCost(balanced),
      totalLeadTime: this.calculateMaxLeadTime(balanced),
      riskScore: this.calculateRiskScore(balanced),
      pros: ['Good value for money', 'Reasonable lead times', 'Moderate risk'],
      cons: ['Not optimized for any single metric'],
      recommended: true
    });

    // Fast Delivery Scenario
    const speedOptimized = this.optimizeByMetric(suppliers, 'delivery');
    scenarios.push({
      id: 'speed-optimized',
      name: 'Rapid Delivery',
      description: 'Fastest possible delivery times',
      suppliers: speedOptimized.map(s => s.id),
      totalCost: this.calculateTotalCost(speedOptimized),
      totalLeadTime: this.calculateMaxLeadTime(speedOptimized),
      riskScore: this.calculateRiskScore(speedOptimized),
      pros: ['Fastest delivery', 'Good for urgent projects'],
      cons: ['Premium pricing', 'Limited supplier options'],
      recommended: false
    });

    return scenarios;
  }

  private optimizeByMetric(suppliers: Supplier[], metric: keyof SupplierScore): Supplier[] {
    return suppliers
      .sort((a, b) => b.aiScore[metric] - a.aiScore[metric])
      .slice(0, 3);
  }

  private optimizeBalanced(suppliers: Supplier[]): Supplier[] {
    return suppliers
      .sort((a, b) => b.aiScore.overall - a.aiScore.overall)
      .slice(0, 3);
  }

  private calculateTotalCost(suppliers: Supplier[]): string {
    const total = suppliers.reduce((sum, s) => {
      const price = parseFloat(s.pricing.currentPrice.replace(/[^0-9.-]+/g, ''));
      return sum + price;
    }, 0);
    return `$${total.toLocaleString()}`;
  }

  private calculateMaxLeadTime(suppliers: Supplier[]): string {
    const maxWeeks = Math.max(...suppliers.map(s => {
      const match = s.capacity.productionLeadTime.match(/(\d+)/);
      return match ? parseInt(match[1]) : 0;
    }));
    return `${maxWeeks} weeks`;
  }

  private calculateRiskScore(suppliers: Supplier[]): number {
    const avgRisk = suppliers.reduce((sum, s) => {
      const riskValue = s.riskLevel === 'Low' ? 20 : s.riskLevel === 'Medium' ? 50 : 80;
      return sum + riskValue;
    }, 0) / suppliers.length;
    return Math.round(avgRisk);
  }
}

export class SupplierFilterService {
  applyFilters(suppliers: Supplier[], filters: SupplierFilters): Supplier[] {
    let filtered = [...suppliers];

    if (filters.categories?.length) {
      filtered = filtered.filter(s => 
        s.specializations.some(spec => filters.categories!.includes(spec))
      );
    }

    if (filters.priceRange) {
      filtered = filtered.filter(s => {
        const price = parseFloat(s.pricing.currentPrice.replace(/[^0-9.-]+/g, ''));
        return price >= filters.priceRange!.min && price <= filters.priceRange!.max;
      });
    }

    if (filters.leadTime) {
      filtered = filtered.filter(s => {
        const weeks = parseInt(s.capacity.productionLeadTime.match(/(\d+)/)?.[1] || '0');
        const maxWeeks = filters.leadTime!.unit === 'weeks' 
          ? filters.leadTime!.max 
          : filters.leadTime!.unit === 'months' 
            ? filters.leadTime!.max * 4 
            : filters.leadTime!.max / 7;
        return weeks <= maxWeeks;
      });
    }

    if (filters.distance) {
      filtered = filtered.filter(s => {
        const km = parseFloat(s.location.distance.replace(/[^0-9.-]+/g, ''));
        const maxKm = filters.distance!.unit === 'km' 
          ? filters.distance!.max 
          : filters.distance!.max * 1.60934;
        return km <= maxKm;
      });
    }

    if (filters.certifications?.length) {
      filtered = filtered.filter(s => 
        filters.certifications!.every(cert => s.certifications.includes(cert))
      );
    }

    if (filters.minRating) {
      filtered = filtered.filter(s => s.performance.averageRating >= filters.minRating!);
    }

    if (filters.minESGScore) {
      filtered = filtered.filter(s => s.esgRating.sustainabilityScore >= filters.minESGScore!);
    }

    if (filters.riskLevel?.length) {
      filtered = filtered.filter(s => filters.riskLevel!.includes(s.riskLevel));
    }

    return filtered;
  }

  generateSmartQuery(query: string): SupplierFilters {
    const filters: SupplierFilters = {};
    
    const priceMatch = query.match(/under \$?(\d+)k?/i);
    if (priceMatch) {
      const value = parseInt(priceMatch[1]) * (priceMatch[0].includes('k') ? 1000 : 1);
      filters.priceRange = { min: 0, max: value };
    }

    const distanceMatch = query.match(/within (\d+)\s?(km|miles?)/i);
    if (distanceMatch) {
      filters.distance = {
        max: parseInt(distanceMatch[1]),
        unit: distanceMatch[2].toLowerCase().startsWith('mile') ? 'miles' : 'km'
      };
    }

    if (/eco|green|sustainable/i.test(query)) {
      filters.minESGScore = 70;
    }

    if (/fast|quick|urgent/i.test(query)) {
      filters.leadTime = { max: 2, unit: 'weeks' };
    }

    if (/reliable|trusted/i.test(query)) {
      filters.minRating = 4.0;
      filters.riskLevel = ['Low'];
    }

    return filters;
  }
}