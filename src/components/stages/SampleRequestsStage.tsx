import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface SampleItem {
  id: string;
  product: string;
  supplier: string;
  status: 'not-requested' | 'requested' | 'shipped' | 'arrived' | 'reviewed';
  requestDate?: string;
  eta?: string;
  trackingNumber?: string;
  notes?: string;
}

export const SampleRequestsStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [samples, setSamples] = useState<SampleItem[]>([
    {
      id: '1',
      product: 'Lobby Chandelier - Model LC-2024',
      supplier: 'Premium Lighting Co.',
      status: 'not-requested'
    },
    {
      id: '2',
      product: 'Wall Sconces - WS-500 Series',
      supplier: 'Global Hospitality Solutions',
      status: 'requested',
      requestDate: '2024-09-05',
      eta: '2024-09-12'
    },
    {
      id: '3',
      product: 'Floor Lamps - Modern Collection',
      supplier: 'Premium Lighting Co.',
      status: 'shipped',
      requestDate: '2024-09-03',
      eta: '2024-09-10',
      trackingNumber: 'DHL-123456789'
    },
    {
      id: '4',
      product: 'Bathroom Fixtures - Chrome Set',
      supplier: 'Luxury Fixtures International',
      status: 'arrived',
      requestDate: '2024-09-01',
      notes: 'Ready for review'
    },
    {
      id: '5',
      product: 'Kitchen Faucets - Professional Series',
      supplier: 'Regional Supply Direct',
      status: 'reviewed',
      requestDate: '2024-08-28',
      notes: 'Approved - meets all specifications'
    }
  ]);

  const handleRequestSample = (sampleId: string) => {
    setSamples(samples.map(sample => 
      sample.id === sampleId 
        ? { ...sample, status: 'requested', requestDate: new Date().toISOString().split('T')[0], eta: '2024-09-15' }
        : sample
    ));
  };

  const handleRequestAll = () => {
    setSamples(samples.map(sample => 
      sample.status === 'not-requested'
        ? { ...sample, status: 'requested', requestDate: new Date().toISOString().split('T')[0], eta: '2024-09-15' }
        : sample
    ));
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'not-requested': return '⏳';
      case 'requested': return '✓';
      case 'shipped': return '🚚';
      case 'arrived': return '📦';
      case 'reviewed': return '✅';
      default: return '❓';
    }
  };

  const getStatusVariant = (status: string) => {
    switch(status) {
      case 'not-requested': return 'default';
      case 'requested': return 'info';
      case 'shipped': return 'warning';
      case 'arrived': return 'success';
      case 'reviewed': return 'success';
      default: return 'default';
    }
  };

  const requestedCount = samples.filter(s => s.status !== 'not-requested').length;
  const arrivedCount = samples.filter(s => s.status === 'arrived' || s.status === 'reviewed').length;

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Sample Requests</h2>
          <p className="stage-subtitle">Request and track product samples</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost" onClick={handleRequestAll}>Request All Samples</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'rfq-bidding' })}>
            Continue to RFQ →
          </Button>
        </div>
      </div>

      <div className="grid grid-3 gap-4 mb-6">
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold mb-1">Total Samples</h4>
            <div className="text-2xl font-bold">{samples.length}</div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">📬</div>
            <h4 className="font-semibold mb-1">Requested</h4>
            <div className="text-2xl font-bold text-blue-600">{requestedCount}</div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">✅</div>
            <h4 className="font-semibold mb-1">Received</h4>
            <div className="text-2xl font-bold text-green-600">{arrivedCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <h3 className="text-xl font-bold">Sample Status Board</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {samples.map((sample) => (
              <div key={sample.id} className="sample-item p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{getStatusIcon(sample.status)}</span>
                      <div>
                        <h4 className="font-semibold">{sample.product}</h4>
                        <p className="text-sm text-gray-600">{sample.supplier}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <Badge variant={getStatusVariant(sample.status)}>
                        {sample.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                      
                      {sample.requestDate && (
                        <span className="text-gray-500">
                          Requested: {sample.requestDate}
                        </span>
                      )}
                      
                      {sample.eta && sample.status !== 'arrived' && sample.status !== 'reviewed' && (
                        <span className="text-blue-600">
                          ETA: {sample.eta}
                        </span>
                      )}
                      
                      {sample.trackingNumber && (
                        <span className="text-gray-600">
                          Tracking: {sample.trackingNumber}
                        </span>
                      )}
                      
                      {sample.notes && (
                        <span className="text-green-600 font-medium">
                          {sample.notes}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    {sample.status === 'not-requested' && (
                      <Button variant="primary" size="sm" onClick={() => handleRequestSample(sample.id)}>
                        Request Sample
                      </Button>
                    )}
                    {sample.status === 'shipped' && (
                      <Button variant="ghost" size="sm">
                        Track Shipment
                      </Button>
                    )}
                    {sample.status === 'arrived' && (
                      <Button variant="success" size="sm">
                        Review Sample
                      </Button>
                    )}
                  </div>
                </div>
                
                {sample.status === 'shipped' && (
                  <div className="mt-3 bg-blue-50 p-2 rounded text-sm">
                    🚚 Your sample is in transit. Click "Track Shipment" for real-time updates.
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};