import React, { useState, useMemo } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';

interface Supplier {
  id: string;
  name: string;
  matchPercent: number;
  price: string;
  priceLevel: number;
  leadTime: string;
  distance: string;
  certifications: string[];
  specialNotes?: string;
  previousProjects?: string[];
  hasBrochure: boolean;
  // Enhanced fields
  aiScore?: number;
  esgScore?: number;
  onTimeDelivery?: number;
  qualityScore?: number;
  riskLevel?: 'Low' | 'Medium' | 'High';
  capacity?: number;
  recommendation?: string;
  priceCompetitiveness?: 'Very Competitive' | 'Competitive' | 'Average' | 'Premium';
  teamVotes?: Array<{ rating: number; user: string }>;
}

export const SupplierReviewStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState('Lobby Lighting');
  const [selectedZone, setSelectedZone] = useState('Zone A - Lobby');
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'comparison' | 'scenarios'>('list');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    priceRange: { min: 0, max: Infinity },
    leadTime: { max: 12, unit: 'weeks' },
    minRating: 0,
    riskLevel: [] as string[],
    esgScore: 0
  });

  const suppliers: Supplier[] = [
    {
      id: '1',
      name: 'Global Hospitality Solutions',
      matchPercent: 95,
      price: '$125,000',
      priceLevel: 3,
      leadTime: '6 weeks',
      distance: '3000km',
      certifications: ['UL', 'CE', 'ISO 9001'],
      previousProjects: ['Miami Beach Hotel', 'NYC Tower'],
      hasBrochure: true,
      aiScore: 92,
      esgScore: 87,
      onTimeDelivery: 96,
      qualityScore: 94,
      riskLevel: 'Low',
      capacity: 35,
      recommendation: '🤖 Best overall match with exceptional track record',
      priceCompetitiveness: 'Competitive',
      teamVotes: [{rating: 5, user: 'Sarah'}, {rating: 4.5, user: 'Mike'}]
    },
    {
      id: '2',
      name: 'Premium Lighting Co.',
      matchPercent: 92,
      price: '$118,000',
      priceLevel: 2,
      leadTime: '4 weeks',
      distance: '2000km',
      certifications: ['UL', 'Miami Dade Approved'],
      specialNotes: 'Fast delivery, worked on similar Miami project',
      hasBrochure: true,
      aiScore: 89,
      esgScore: 75,
      onTimeDelivery: 98,
      qualityScore: 88,
      riskLevel: 'Low',
      capacity: 45,
      priceCompetitiveness: 'Very Competitive'
    },
    {
      id: '3',
      name: 'Luxury Fixtures International',
      matchPercent: 88,
      price: '$132,000',
      priceLevel: 4,
      leadTime: '8 weeks',
      distance: '4500km',
      certifications: ['CE', 'ISO 9001', 'LEED Gold'],
      hasBrochure: true,
      aiScore: 85,
      esgScore: 92,
      onTimeDelivery: 88,
      qualityScore: 92,
      riskLevel: 'Medium',
      capacity: 70,
      priceCompetitiveness: 'Premium'
    },
    {
      id: '4',
      name: 'Regional Supply Direct',
      matchPercent: 85,
      price: '$110,000',
      priceLevel: 2,
      leadTime: '5 weeks',
      distance: '1500km',
      certifications: ['UL'],
      hasBrochure: false,
      aiScore: 78,
      esgScore: 65,
      onTimeDelivery: 85,
      qualityScore: 80,
      riskLevel: 'Low',
      capacity: 20
    },
    {
      id: '5',
      name: 'Eco-Light Systems',
      matchPercent: 82,
      price: '$115,000',
      priceLevel: 2,
      leadTime: '7 weeks',
      distance: '2500km',
      certifications: ['Energy Star', 'LEED Platinum'],
      specialNotes: 'Sustainable materials focus',
      hasBrochure: true,
      aiScore: 80,
      esgScore: 95,
      onTimeDelivery: 82,
      qualityScore: 85,
      riskLevel: 'Low',
      capacity: 55,
      recommendation: '🌱 Best eco-friendly option with platinum sustainability rating',
      priceCompetitiveness: 'Competitive'
    },
    {
      id: '6',
      name: 'Quick Ship Lighting',
      matchPercent: 78,
      price: '$108,000',
      priceLevel: 1,
      leadTime: '2 weeks',
      distance: '500km',
      certifications: ['UL'],
      specialNotes: 'Fastest delivery, limited customization',
      hasBrochure: false,
      aiScore: 72,
      esgScore: 60,
      onTimeDelivery: 99,
      qualityScore: 75,
      riskLevel: 'Low',
      capacity: 10,
      recommendation: '⚡ Fastest delivery option for urgent projects',
      priceCompetitiveness: 'Very Competitive',
      teamVotes: [{rating: 4, user: 'John'}]
    }
  ];

  const categories = [
    'Lobby Lighting',
    'Room Furniture',
    'Bathroom Fixtures',
    'Kitchen Equipment',
    'Flooring',
    'Window Treatments'
  ];

  const zones = [
    'Zone A - Lobby',
    'Zone B - Guest Rooms',
    'Zone C - Restaurant',
    'Zone D - Pool Area',
    'Zone E - Conference',
    'Zone F - Spa'
  ];

  const getPriceLevelDisplay = (level: number) => {
    return '💲'.repeat(level);
  };

  const handleSelectSupplier = (supplierId: string) => {
    if (selectedSuppliers.includes(supplierId)) {
      setSelectedSuppliers(selectedSuppliers.filter(id => id !== supplierId));
    } else {
      setSelectedSuppliers([...selectedSuppliers, supplierId]);
    }
  };

  const handleCompareSelected = () => {
    if (selectedSuppliers.length >= 2) {
      setViewMode('comparison');
    }
  };

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(supplier => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!supplier.name.toLowerCase().includes(query) &&
            !supplier.certifications.some(c => c.toLowerCase().includes(query))) {
          return false;
        }
      }
      
      const price = parseInt(supplier.price.replace(/[^0-9]/g, ''));
      if (price < filters.priceRange.min || price > filters.priceRange.max) {
        return false;
      }
      
      if (filters.riskLevel.length > 0 && supplier.riskLevel) {
        if (!filters.riskLevel.includes(supplier.riskLevel)) {
          return false;
        }
      }
      
      if (filters.esgScore > 0 && supplier.esgScore) {
        if (supplier.esgScore < filters.esgScore) {
          return false;
        }
      }
      
      return true;
    });
  }, [suppliers, searchQuery, filters]);

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Supplier & Manufacturer Review</h2>
          <p className="stage-subtitle">Granular matching by category, product, and zone</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost" onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}>
            {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
          </Button>
          <Button 
            variant="primary" 
            onClick={handleCompareSelected}
            disabled={selectedSuppliers.length < 2}
          >
            Compare Selected ({selectedSuppliers.length}) →
          </Button>
        </div>
      </div>

      {/* Smart Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 Smart search: e.g., 'eco-friendly suppliers within 500km under $120k'"
          className="w-full p-3 border rounded-lg text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="supplier-filters mb-6">
        <div className="grid grid-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select 
              className="w-full p-2 border rounded-lg"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Zone</label>
            <select 
              className="w-full p-2 border rounded-lg"
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
            >
              {zones.map(zone => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Product</label>
            <select className="w-full p-2 border rounded-lg">
              <option>Chandelier - Main</option>
              <option>Wall Sconces</option>
              <option>Ceiling Fixtures</option>
              <option>Floor Lamps</option>
            </select>
          </div>
        </div>
      </div>

      <div className="supplier-list">
        <Card variant="elevated" className="mb-4">
          <CardHeader>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">
                Supplier List - {selectedCategory} → {selectedZone}
              </h3>
              <Badge variant="info">{suppliers.length} suppliers found</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredSuppliers.map((supplier) => (
                <div 
                  key={supplier.id} 
                  className={`supplier-card p-4 border rounded-lg transition-all ${
                    selectedSuppliers.includes(supplier.id) 
                      ? 'border-blue-500 bg-blue-50 shadow-lg' 
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <input
                          type="checkbox"
                          checked={selectedSuppliers.includes(supplier.id)}
                          onChange={() => handleSelectSupplier(supplier.id)}
                          className="w-4 h-4 cursor-pointer"
                        />
                        <h4 className="text-lg font-semibold">{supplier.name}</h4>
                        <Badge variant={supplier.matchPercent >= 90 ? 'success' : 'warning'}>
                          {supplier.matchPercent}% Match
                        </Badge>
                        {supplier.aiScore && supplier.aiScore >= 90 && (
                          <Badge variant="info">AI: {supplier.aiScore}</Badge>
                        )}
                      </div>
                      
                      {supplier.recommendation && (
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded p-2 mb-2 text-sm">
                          {supplier.recommendation}
                        </div>
                      )}
                      
                      <div className="grid grid-4 gap-4 mb-3 text-sm">
                        <div>
                          <span className="text-gray-500">Price:</span>
                          <div className="font-semibold">
                            {supplier.price} {getPriceLevelDisplay(supplier.priceLevel)}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">Lead Time:</span>
                          <div className="font-semibold">{supplier.leadTime}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Distance:</span>
                          <div className="font-semibold">{supplier.distance}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Certifications:</span>
                          <div className="flex gap-1 flex-wrap">
                            {supplier.certifications.map(cert => (
                              <Badge key={cert} variant="default" size="sm">{cert}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {supplier.specialNotes && (
                        <div className="text-sm text-blue-600 mb-2">
                          ℹ️ {supplier.specialNotes}
                        </div>
                      )}

                      {supplier.previousProjects && (
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Previous Projects:</span> {supplier.previousProjects.join(', ')}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button 
                        variant={selectedSuppliers.includes(supplier.id) ? 'success' : 'primary'} 
                        size="sm" 
                        onClick={() => handleSelectSupplier(supplier.id)}
                      >
                        {selectedSuppliers.includes(supplier.id) ? 'Selected ✓' : 'Select'}
                      </Button>
                      {supplier.hasBrochure && (
                        <Button variant="ghost" size="sm">
                          📄 Brochure
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <ProgressBar value={supplier.matchPercent} variant={supplier.matchPercent >= 90 ? 'success' : 'warning'} />
                    
                    {/* Enhanced Metrics Row */}
                    {(supplier.onTimeDelivery || supplier.qualityScore || supplier.esgScore) && (
                      <div className="grid grid-cols-4 gap-2 mt-3 text-xs">
                        {supplier.onTimeDelivery && (
                          <div className="text-center p-1 bg-gray-50 rounded">
                            <div className="font-bold">{supplier.onTimeDelivery}%</div>
                            <div className="text-gray-500">On-Time</div>
                          </div>
                        )}
                        {supplier.qualityScore && (
                          <div className="text-center p-1 bg-gray-50 rounded">
                            <div className="font-bold">{supplier.qualityScore}%</div>
                            <div className="text-gray-500">Quality</div>
                          </div>
                        )}
                        {supplier.esgScore && (
                          <div className="text-center p-1 bg-gray-50 rounded">
                            <div className="font-bold">{supplier.esgScore}</div>
                            <div className="text-gray-500">ESG</div>
                          </div>
                        )}
                        {supplier.capacity && (
                          <div className="text-center p-1 bg-gray-50 rounded">
                            <div className="font-bold">{100 - supplier.capacity}%</div>
                            <div className="text-gray-500">Available</div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Team Votes */}
                    {supplier.teamVotes && supplier.teamVotes.length > 0 && (
                      <div className="mt-2 p-2 bg-yellow-50 rounded text-xs">
                        <span className="font-medium">Team Rating: </span>
                        <span className="text-yellow-600 font-bold">
                          {(supplier.teamVotes.reduce((a, v) => a + v.rating, 0) / supplier.teamVotes.length).toFixed(1)} ⭐
                        </span>
                        <span className="text-gray-500 ml-1">({supplier.teamVotes.length} votes)</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Advanced Filters Panel */}
        {showAdvancedFilters && (
          <Card variant="elevated" className="mb-4">
            <CardHeader>
              <h3 className="text-md font-semibold">Advanced Filters</h3>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Max Price</label>
                  <input
                    type="number"
                    placeholder="e.g., 150000"
                    className="w-full p-2 border rounded text-sm"
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: { ...prev.priceRange, max: Number(e.target.value) || Infinity }
                    }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Min ESG Score</label>
                  <select 
                    className="w-full p-2 border rounded text-sm"
                    onChange={(e) => setFilters(prev => ({ ...prev, esgScore: Number(e.target.value) }))}
                  >
                    <option value="0">Any</option>
                    <option value="70">70+ (Good)</option>
                    <option value="80">80+ (Excellent)</option>
                    <option value="90">90+ (Outstanding)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Risk Level</label>
                  <select 
                    className="w-full p-2 border rounded text-sm"
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      riskLevel: e.target.value ? [e.target.value] : []
                    }))}
                  >
                    <option value="">Any</option>
                    <option value="Low">Low Only</option>
                    <option value="Medium">Medium or Better</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Max Lead Time</label>
                  <select className="w-full p-2 border rounded text-sm">
                    <option value="4">4 weeks</option>
                    <option value="6">6 weeks</option>
                    <option value="8">8 weeks</option>
                    <option value="12">12 weeks</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Comparison View */}
        {viewMode === 'comparison' && selectedSuppliers.length >= 2 && (
          <Card variant="elevated" className="mb-4">
            <CardHeader>
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Side-by-Side Comparison</h3>
                <Button variant="ghost" size="sm" onClick={() => setViewMode('list')}>Back to List</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Metric</th>
                      {filteredSuppliers.filter(s => selectedSuppliers.includes(s.id)).map(s => (
                        <th key={s.id} className="text-center p-2">{s.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Price</td>
                      {filteredSuppliers.filter(s => selectedSuppliers.includes(s.id)).map(s => (
                        <td key={s.id} className="text-center p-2">{s.price}</td>
                      ))}
                    </tr>
                    <tr className="border-b bg-gray-50">
                      <td className="p-2 font-medium">Lead Time</td>
                      {filteredSuppliers.filter(s => selectedSuppliers.includes(s.id)).map(s => (
                        <td key={s.id} className="text-center p-2">{s.leadTime}</td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Match %</td>
                      {filteredSuppliers.filter(s => selectedSuppliers.includes(s.id)).map(s => (
                        <td key={s.id} className="text-center p-2">
                          <Badge variant={s.matchPercent >= 90 ? 'success' : 'warning'}>
                            {s.matchPercent}%
                          </Badge>
                        </td>
                      ))}
                    </tr>
                    {filteredSuppliers.some(s => s.aiScore) && (
                      <tr className="border-b bg-gray-50">
                        <td className="p-2 font-medium">AI Score</td>
                        {filteredSuppliers.filter(s => selectedSuppliers.includes(s.id)).map(s => (
                          <td key={s.id} className="text-center p-2">{s.aiScore || 'N/A'}</td>
                        ))}
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-3 gap-4">
          <Card variant="default">
            <CardContent className="text-center">
              <div className="text-3xl mb-2">📊</div>
              <h4 className="font-semibold mb-1">Average Match</h4>
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(filteredSuppliers.reduce((a, s) => a + s.matchPercent, 0) / filteredSuppliers.length)}%
              </div>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="text-center">
              <div className="text-3xl mb-2">⏱️</div>
              <h4 className="font-semibold mb-1">Avg Lead Time</h4>
              <div className="text-2xl font-bold text-blue-600">5.5 weeks</div>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="text-center">
              <div className="text-3xl mb-2">🏆</div>
              <h4 className="font-semibold mb-1">Best Value</h4>
              <div className="text-lg font-bold text-green-600">Premium Lighting Co.</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};