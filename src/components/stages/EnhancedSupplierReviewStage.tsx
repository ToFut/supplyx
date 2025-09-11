import React, { useState, useEffect, useMemo } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { 
  Supplier, 
  SupplierFilters, 
  ScenarioModel, 
  TeamVote,
  SavedSearch,
  BulkComparisonConfig 
} from '../../types/supplier';
import { 
  SupplierScoringEngine, 
  SupplierPredictionService, 
  ScenarioModeling,
  SupplierFilterService 
} from '../../services/supplierService';

export const EnhancedSupplierReviewStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
  const [activeView, setActiveView] = useState<'grid' | 'comparison' | 'scenarios'>('grid');
  const [filters, setFilters] = useState<SupplierFilters>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showBulkOperations, setShowBulkOperations] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [scenarios, setScenarios] = useState<ScenarioModel[]>([]);
  const [showVoting, setShowVoting] = useState(false);
  const [expandedSupplier, setExpandedSupplier] = useState<string | null>(null);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);

  const scoringEngine = useMemo(() => new SupplierScoringEngine(), []);
  const predictionService = useMemo(() => new SupplierPredictionService(), []);
  const scenarioModeling = useMemo(() => new ScenarioModeling(), []);
  const filterService = useMemo(() => new SupplierFilterService(), []);

  // Mock enhanced supplier data
  const mockSuppliers: Supplier[] = [
    {
      id: '1',
      name: 'Global Hospitality Solutions',
      logo: '/logos/ghs.png',
      website: 'www.ghs.com',
      description: 'Premium hospitality supplier with 25+ years experience',
      matchPercent: 95,
      aiScore: {
        overall: 92,
        quality: 95,
        price: 85,
        delivery: 90,
        sustainability: 88,
        reliability: 94,
        innovation: 90
      },
      recommendationReason: 'Best overall match with exceptional track record in luxury hotels',
      pricing: {
        currentPrice: '$125,000',
        priceHistory: [
          { date: '2024-01', price: 120000 },
          { date: '2024-06', price: 122000 },
          { date: '2024-12', price: 125000 }
        ],
        priceLevel: 3,
        competitiveness: 'Competitive',
        volumeDiscounts: [
          { quantity: 10, discount: 5 },
          { quantity: 50, discount: 10 },
          { quantity: 100, discount: 15 }
        ],
        pricePrediction: {
          nextMonth: 126000,
          trend: 'stable',
          confidence: 85
        }
      },
      performance: {
        onTimeDelivery: 96,
        qualityScore: 94,
        responseTime: '2 hours',
        defectRate: 0.8,
        completedProjects: 127,
        averageRating: 4.8,
        totalReviews: 89
      },
      capacity: {
        currentUtilization: 65,
        maxCapacity: '500 units/month',
        availableSlots: 12,
        nextAvailableDate: '2025-02-15',
        productionLeadTime: '6 weeks',
        rushOrderCapable: true
      },
      location: {
        country: 'USA',
        city: 'Miami',
        distance: '50km',
        shippingZones: ['Southeast', 'Caribbean', 'Latin America'],
        warehouses: 3
      },
      certifications: ['ISO 9001', 'UL', 'CE', 'FSC', 'LEED Gold'],
      esgRating: {
        environmental: 85,
        social: 88,
        governance: 90,
        certifications: ['B Corp', 'Carbon Neutral', 'Fair Trade'],
        lastAuditDate: '2024-09-15',
        carbonFootprint: 120,
        sustainabilityScore: 87
      },
      financialHealth: {
        creditScore: 'A+',
        revenue: '$45M',
        yearsInBusiness: 25,
        financialRating: 'AA',
        insuranceCoverage: '$10M',
        paymentTerms: 'Net 30'
      },
      previousProjects: [
        {
          id: 'p1',
          name: 'Miami Beach Resort',
          client: 'Luxury Hotels Group',
          value: '$2.5M',
          completionDate: '2024-06',
          rating: 5,
          images: ['project1.jpg'],
          reference: {
            name: 'John Smith',
            title: 'Procurement Director',
            contact: 'john@luxuryhotels.com',
            verified: true
          }
        },
        {
          id: 'p2',
          name: 'NYC Tower Hotel',
          client: 'Metropolitan Properties',
          value: '$3.8M',
          completionDate: '2024-03',
          rating: 4.9,
          images: ['project2.jpg']
        }
      ],
      specializations: ['Luxury Hotels', 'Boutique Properties', 'Resort Furnishing'],
      industries: ['Hospitality', 'Tourism', 'Commercial Real Estate'],
      teamVotes: [
        {
          userId: 'u1',
          userName: 'Sarah Chen',
          rating: 5,
          comment: 'Excellent quality and service',
          timestamp: '2025-01-10T10:00:00Z',
          role: 'Procurement Manager'
        }
      ],
      averageTeamRating: 4.8,
      hasBrochure: true,
      hasARShowroom: true,
      documents: [
        { type: 'brochure', name: 'Product Catalog 2025', url: '/docs/catalog.pdf' },
        { type: 'certification', name: 'ISO Certificate', url: '/docs/iso.pdf' }
      ],
      riskLevel: 'Low',
      riskFactors: [],
      contacts: [
        {
          name: 'Michael Johnson',
          role: 'Account Manager',
          email: 'michael@ghs.com',
          phone: '+1-305-555-0100',
          preferred: true
        }
      ],
      lastUpdated: '2025-01-15',
      tags: ['Premium', 'Fast Delivery', 'Sustainable']
    }
    // Add more suppliers with similar structure
  ];

  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);

  useEffect(() => {
    // Apply smart filtering based on search query
    if (searchQuery) {
      const smartFilters = filterService.generateSmartQuery(searchQuery);
      setFilters(smartFilters);
    }
  }, [searchQuery, filterService]);

  useEffect(() => {
    // Generate scenarios when suppliers are selected
    if (selectedSuppliers.length >= 2) {
      const selected = suppliers.filter(s => selectedSuppliers.includes(s.id));
      const newScenarios = scenarioModeling.generateScenarios(selected, {});
      setScenarios(newScenarios);
    }
  }, [selectedSuppliers, suppliers, scenarioModeling]);

  const filteredSuppliers = useMemo(() => {
    return filterService.applyFilters(suppliers, filters);
  }, [suppliers, filters, filterService]);

  const handleVote = (supplierId: string, rating: number, comment: string) => {
    const vote: TeamVote = {
      userId: 'current-user',
      userName: 'Current User',
      rating,
      comment,
      timestamp: new Date().toISOString(),
      role: 'Project Manager'
    };

    setSuppliers(prev => prev.map(s => 
      s.id === supplierId 
        ? { 
            ...s, 
            teamVotes: [...(s.teamVotes || []), vote],
            averageTeamRating: calculateAverageRating([...(s.teamVotes || []), vote])
          }
        : s
    ));
  };

  const calculateAverageRating = (votes: TeamVote[]): number => {
    if (votes.length === 0) return 0;
    const sum = votes.reduce((acc, vote) => acc + vote.rating, 0);
    return Math.round((sum / votes.length) * 10) / 10;
  };

  const renderFilterPanel = () => (
    <div className="filter-panel bg-white rounded-lg shadow-sm p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Advanced Filters</h3>
        <Button variant="ghost" size="sm" onClick={() => setFilters({})}>
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Smart Search */}
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-2">Smart Search</label>
          <input
            type="text"
            placeholder="e.g., 'eco-friendly suppliers within 500km under $100k'"
            className="w-full p-2 border rounded-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium mb-2">Price Range</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              className="w-1/2 p-2 border rounded-lg"
              onChange={(e) => setFilters(prev => ({
                ...prev,
                priceRange: { ...prev.priceRange, min: Number(e.target.value) || 0 }
              }))}
            />
            <input
              type="number"
              placeholder="Max"
              className="w-1/2 p-2 border rounded-lg"
              onChange={(e) => setFilters(prev => ({
                ...prev,
                priceRange: { ...prev.priceRange, max: Number(e.target.value) || Infinity }
              }))}
            />
          </div>
        </div>

        {/* Lead Time */}
        <div>
          <label className="block text-sm font-medium mb-2">Max Lead Time</label>
          <div className="flex gap-2">
            <input
              type="number"
              className="w-1/2 p-2 border rounded-lg"
              onChange={(e) => setFilters(prev => ({
                ...prev,
                leadTime: { max: Number(e.target.value), unit: 'weeks' }
              }))}
            />
            <select className="w-1/2 p-2 border rounded-lg">
              <option value="weeks">Weeks</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>

        {/* Distance */}
        <div>
          <label className="block text-sm font-medium mb-2">Max Distance</label>
          <div className="flex gap-2">
            <input
              type="number"
              className="w-1/2 p-2 border rounded-lg"
              onChange={(e) => setFilters(prev => ({
                ...prev,
                distance: { max: Number(e.target.value), unit: 'km' }
              }))}
            />
            <select className="w-1/2 p-2 border rounded-lg">
              <option value="km">km</option>
              <option value="miles">miles</option>
            </select>
          </div>
        </div>

        {/* Min Rating */}
        <div>
          <label className="block text-sm font-medium mb-2">Min Rating</label>
          <select 
            className="w-full p-2 border rounded-lg"
            onChange={(e) => setFilters(prev => ({
              ...prev,
              minRating: Number(e.target.value)
            }))}
          >
            <option value="">Any</option>
            <option value="4.5">4.5+ ⭐</option>
            <option value="4">4+ ⭐</option>
            <option value="3.5">3.5+ ⭐</option>
          </select>
        </div>

        {/* ESG Score */}
        <div>
          <label className="block text-sm font-medium mb-2">Min ESG Score</label>
          <select 
            className="w-full p-2 border rounded-lg"
            onChange={(e) => setFilters(prev => ({
              ...prev,
              minESGScore: Number(e.target.value)
            }))}
          >
            <option value="">Any</option>
            <option value="80">80+ (Excellent)</option>
            <option value="70">70+ (Good)</option>
            <option value="60">60+ (Fair)</option>
          </select>
        </div>

        {/* Risk Level */}
        <div>
          <label className="block text-sm font-medium mb-2">Risk Level</label>
          <select 
            className="w-full p-2 border rounded-lg"
            onChange={(e) => setFilters(prev => ({
              ...prev,
              riskLevel: e.target.value ? [e.target.value as 'Low' | 'Medium' | 'High'] : undefined
            }))}
          >
            <option value="">Any</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>
        </div>
      </div>

      {/* Saved Searches */}
      <div className="mt-4 flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => {
          const newSearch: SavedSearch = {
            id: Date.now().toString(),
            name: `Search ${savedSearches.length + 1}`,
            filters,
            createdAt: new Date().toISOString(),
            alertEnabled: false
          };
          setSavedSearches([...savedSearches, newSearch]);
        }}>
          💾 Save Search
        </Button>
        
        {savedSearches.length > 0 && (
          <div className="flex gap-2">
            {savedSearches.map(search => (
              <Badge 
                key={search.id} 
                variant="default"
                className="cursor-pointer"
                onClick={() => setFilters(search.filters)}
              >
                {search.name}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderSupplierCard = (supplier: Supplier) => (
    <div 
      key={supplier.id} 
      className={`supplier-card border rounded-lg p-4 transition-all ${
        selectedSuppliers.includes(supplier.id) ? 'border-blue-500 bg-blue-50' : 'hover:shadow-lg'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={selectedSuppliers.includes(supplier.id)}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedSuppliers([...selectedSuppliers, supplier.id]);
              } else {
                setSelectedSuppliers(selectedSuppliers.filter(id => id !== supplier.id));
              }
            }}
            className="w-5 h-5"
          />
          <div>
            <h4 className="text-lg font-semibold">{supplier.name}</h4>
            <p className="text-sm text-gray-600">{supplier.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={supplier.aiScore.overall >= 90 ? 'success' : 'warning'}>
            AI Score: {supplier.aiScore.overall}
          </Badge>
          {supplier.hasARShowroom && (
            <Badge variant="info">🥽 AR</Badge>
          )}
        </div>
      </div>

      {/* AI Recommendation */}
      {supplier.recommendationReason && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 mb-3">
          <p className="text-sm flex items-start gap-2">
            <span className="text-lg">🤖</span>
            <span>{supplier.recommendationReason}</span>
          </p>
        </div>
      )}

      {/* Score Breakdown */}
      <div className="grid grid-cols-3 gap-2 mb-3 text-sm">
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="font-semibold">{supplier.aiScore.quality}</div>
          <div className="text-xs text-gray-600">Quality</div>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="font-semibold">{supplier.aiScore.delivery}</div>
          <div className="text-xs text-gray-600">Delivery</div>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="font-semibold">{supplier.aiScore.sustainability}</div>
          <div className="text-xs text-gray-600">ESG</div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
        <div>
          <span className="text-gray-600">Price:</span>
          <div className="font-semibold flex items-center gap-2">
            {supplier.pricing.currentPrice}
            {supplier.pricing.pricePrediction && (
              <span className={`text-xs ${
                supplier.pricing.pricePrediction.trend === 'up' ? 'text-red-500' : 
                supplier.pricing.pricePrediction.trend === 'down' ? 'text-green-500' : 
                'text-gray-500'
              }`}>
                {supplier.pricing.pricePrediction.trend === 'up' ? '↑' : 
                 supplier.pricing.pricePrediction.trend === 'down' ? '↓' : '→'}
              </span>
            )}
          </div>
        </div>
        <div>
          <span className="text-gray-600">Lead Time:</span>
          <div className="font-semibold">{supplier.capacity.productionLeadTime}</div>
        </div>
        <div>
          <span className="text-gray-600">On-Time Delivery:</span>
          <div className="font-semibold">{supplier.performance.onTimeDelivery}%</div>
        </div>
        <div>
          <span className="text-gray-600">Capacity:</span>
          <div className="font-semibold">
            {100 - supplier.capacity.currentUtilization}% Available
          </div>
        </div>
      </div>

      {/* Team Votes */}
      {supplier.teamVotes && supplier.teamVotes.length > 0 && (
        <div className="bg-yellow-50 rounded p-2 mb-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Team Rating:</span>
            <span className="flex items-center gap-1">
              {supplier.averageTeamRating} ⭐
              <Badge variant="default" size="sm">
                {supplier.teamVotes.length} votes
              </Badge>
            </span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Button 
          variant="primary" 
          size="sm" 
          onClick={() => setExpandedSupplier(supplier.id)}
        >
          View 360° Profile
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setShowVoting(true)}
        >
          Vote
        </Button>
        {supplier.hasBrochure && (
          <Button variant="ghost" size="sm">
            📄 Docs
          </Button>
        )}
      </div>
    </div>
  );

  const renderComparisonView = () => (
    <div className="comparison-view">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Metric</th>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <th key={s.id} className="p-3 text-center">{s.name}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 font-medium">AI Score</td>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <td key={s.id} className="p-3 text-center">
                    <Badge variant={s.aiScore.overall >= 90 ? 'success' : 'warning'}>
                      {s.aiScore.overall}
                    </Badge>
                  </td>
                ))}
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 font-medium">Price</td>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <td key={s.id} className="p-3 text-center">{s.pricing.currentPrice}</td>
                ))}
            </tr>
            <tr>
              <td className="p-3 font-medium">Lead Time</td>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <td key={s.id} className="p-3 text-center">{s.capacity.productionLeadTime}</td>
                ))}
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 font-medium">Quality Score</td>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <td key={s.id} className="p-3 text-center">{s.aiScore.quality}%</td>
                ))}
            </tr>
            <tr>
              <td className="p-3 font-medium">ESG Score</td>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <td key={s.id} className="p-3 text-center">
                    <div className="flex flex-col items-center">
                      <span>{s.esgRating.sustainabilityScore}</span>
                      <div className="flex gap-1 mt-1">
                        {s.esgRating.certifications.slice(0, 2).map(cert => (
                          <Badge key={cert} variant="default" size="sm">{cert}</Badge>
                        ))}
                      </div>
                    </div>
                  </td>
                ))}
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 font-medium">Risk Level</td>
              {filteredSuppliers
                .filter(s => selectedSuppliers.includes(s.id))
                .map(s => (
                  <td key={s.id} className="p-3 text-center">
                    <Badge variant={
                      s.riskLevel === 'Low' ? 'success' : 
                      s.riskLevel === 'Medium' ? 'warning' : 'error'
                    }>
                      {s.riskLevel}
                    </Badge>
                  </td>
                ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderScenarioView = () => (
    <div className="scenarios-view grid gap-4">
      {scenarios.map(scenario => (
        <Card key={scenario.id} variant={scenario.recommended ? 'elevated' : 'default'}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">{scenario.name}</h3>
                <p className="text-sm text-gray-600">{scenario.description}</p>
              </div>
              {scenario.recommended && (
                <Badge variant="success">Recommended</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <span className="text-sm text-gray-600">Total Cost</span>
                <div className="font-semibold text-lg">{scenario.totalCost}</div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Lead Time</span>
                <div className="font-semibold text-lg">{scenario.totalLeadTime}</div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Risk Score</span>
                <div className="font-semibold text-lg">
                  <Badge variant={
                    scenario.riskScore < 30 ? 'success' : 
                    scenario.riskScore < 60 ? 'warning' : 'error'
                  }>
                    {scenario.riskScore}%
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-green-600 mb-2">✓ Pros</h4>
                <ul className="text-sm space-y-1">
                  {scenario.pros.map((pro, i) => (
                    <li key={i}>• {pro}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-red-600 mb-2">✗ Cons</h4>
                <ul className="text-sm space-y-1">
                  {scenario.cons.map((con, i) => (
                    <li key={i}>• {con}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="primary" className="w-full">
              Select This Scenario
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="enhanced-supplier-review">
      <div className="stage-header mb-6">
        <div>
          <h2 className="text-2xl font-bold">Enhanced Supplier & Manufacturer Review</h2>
          <p className="text-gray-600">AI-powered matching with predictive analytics</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={activeView === 'grid' ? 'primary' : 'ghost'}
            onClick={() => setActiveView('grid')}
          >
            Grid View
          </Button>
          <Button 
            variant={activeView === 'comparison' ? 'primary' : 'ghost'}
            onClick={() => setActiveView('comparison')}
            disabled={selectedSuppliers.length < 2}
          >
            Compare ({selectedSuppliers.length})
          </Button>
          <Button 
            variant={activeView === 'scenarios' ? 'primary' : 'ghost'}
            onClick={() => setActiveView('scenarios')}
            disabled={selectedSuppliers.length < 2}
          >
            Scenarios
          </Button>
          <Button 
            variant="ghost"
            onClick={() => setShowBulkOperations(!showBulkOperations)}
          >
            Bulk Operations
          </Button>
        </div>
      </div>

      {renderFilterPanel()}

      {showBulkOperations && (
        <Card variant="elevated" className="mb-4">
          <CardHeader>
            <h3 className="text-lg font-semibold">Bulk Operations</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Categories</label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {['Lighting', 'Furniture', 'Fixtures', 'Flooring', 'Textiles'].map(cat => (
                    <label key={cat} className="flex items-center gap-2">
                      <input 
                        type="checkbox"
                        checked={selectedCategories.has(cat)}
                        onChange={(e) => {
                          const newSet = new Set(selectedCategories);
                          if (e.target.checked) {
                            newSet.add(cat);
                          } else {
                            newSet.delete(cat);
                          }
                          setSelectedCategories(newSet);
                        }}
                      />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Products</label>
                <select multiple className="w-full p-2 border rounded-lg h-40">
                  <option>Chandeliers</option>
                  <option>Wall Sconces</option>
                  <option>Floor Lamps</option>
                  <option>Sofas</option>
                  <option>Dining Tables</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Zones</label>
                <select multiple className="w-full p-2 border rounded-lg h-40">
                  <option>Lobby</option>
                  <option>Guest Rooms</option>
                  <option>Restaurant</option>
                  <option>Pool Area</option>
                  <option>Conference</option>
                </select>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="ghost">Clear Selection</Button>
              <Button variant="primary">
                Compare All ({selectedCategories.size} categories)
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content */}
      {activeView === 'grid' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredSuppliers.map(renderSupplierCard)}
        </div>
      )}

      {activeView === 'comparison' && renderComparisonView()}
      {activeView === 'scenarios' && renderScenarioView()}

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-4 mt-6">
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold">Avg AI Score</h4>
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(filteredSuppliers.reduce((sum, s) => sum + s.aiScore.overall, 0) / filteredSuppliers.length)}
            </div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">🎯</div>
            <h4 className="font-semibold">Best Match</h4>
            <div className="text-lg font-bold text-green-600">
              {filteredSuppliers[0]?.name || 'N/A'}
            </div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="font-semibold">Fastest Delivery</h4>
            <div className="text-lg font-bold text-purple-600">
              2 weeks
            </div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">🌱</div>
            <h4 className="font-semibold">Avg ESG Score</h4>
            <div className="text-2xl font-bold text-green-600">
              {Math.round(filteredSuppliers.reduce((sum, s) => sum + s.esgRating.sustainabilityScore, 0) / filteredSuppliers.length)}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};