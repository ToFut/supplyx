import React, { useState } from 'react';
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
}

export const SupplierReviewStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState('Lobby Lighting');
  const [selectedZone, setSelectedZone] = useState('Zone A - Lobby');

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
      hasBrochure: true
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
      hasBrochure: true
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
      hasBrochure: true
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
      hasBrochure: false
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
      hasBrochure: true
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
      hasBrochure: false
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

  const handleSelectSupplier = (supplier: Supplier) => {
    updateState({
      projectData: {
        ...state.projectData,
        selectedSuppliers: [...(state.projectData.selectedSuppliers || []), supplier]
      }
    });
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Supplier & Manufacturer Review</h2>
          <p className="stage-subtitle">Granular matching by category, product, and zone</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Filter Options</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'supplier-comparison' })}>
            Compare Selected →
          </Button>
        </div>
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
              {suppliers.map((supplier) => (
                <div key={supplier.id} className="supplier-card p-4 border rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold">{supplier.name}</h4>
                        <Badge variant={supplier.matchPercent >= 90 ? 'success' : 'warning'}>
                          {supplier.matchPercent}% Match
                        </Badge>
                      </div>
                      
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
                      <Button variant="primary" size="sm" onClick={() => handleSelectSupplier(supplier)}>
                        Select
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
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-3 gap-4">
          <Card variant="default">
            <CardContent className="text-center">
              <div className="text-3xl mb-2">📊</div>
              <h4 className="font-semibold mb-1">Average Match</h4>
              <div className="text-2xl font-bold text-blue-600">87%</div>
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