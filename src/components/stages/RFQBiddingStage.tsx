import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface RFQItem {
  id: string;
  supplier: string;
  status: 'draft' | 'sent' | 'viewed' | 'responded' | 'expired';
  sentDate?: string;
  responseDate?: string;
  quotedPrice?: string;
  validUntil?: string;
}

export const RFQBiddingStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [rfqs, setRfqs] = useState<RFQItem[]>([
    {
      id: '1',
      supplier: 'Premium Lighting Co.',
      status: 'responded',
      sentDate: '2024-09-05',
      responseDate: '2024-09-06',
      quotedPrice: '$118,000',
      validUntil: '2024-09-20'
    },
    {
      id: '2',
      supplier: 'Global Hospitality Solutions',
      status: 'viewed',
      sentDate: '2024-09-05'
    },
    {
      id: '3',
      supplier: 'Luxury Fixtures International',
      status: 'responded',
      sentDate: '2024-09-05',
      responseDate: '2024-09-07',
      quotedPrice: '$132,000',
      validUntil: '2024-09-20'
    },
    {
      id: '4',
      supplier: 'Regional Supply Direct',
      status: 'sent',
      sentDate: '2024-09-05'
    },
    {
      id: '5',
      supplier: 'Eco-Light Systems',
      status: 'draft'
    }
  ]);

  const handleSendRFQ = (id: string) => {
    setRfqs(rfqs.map(rfq => 
      rfq.id === id 
        ? { ...rfq, status: 'sent', sentDate: new Date().toISOString().split('T')[0] }
        : rfq
    ));
  };

  const handleSendAll = () => {
    setRfqs(rfqs.map(rfq => 
      rfq.status === 'draft'
        ? { ...rfq, status: 'sent', sentDate: new Date().toISOString().split('T')[0] }
        : rfq
    ));
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'draft': return '📝';
      case 'sent': return '✓';
      case 'viewed': return '👁️';
      case 'responded': return '📬';
      case 'expired': return '⏰';
      default: return '❓';
    }
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">RFQ (Request for Quote)</h2>
          <p className="stage-subtitle">Collect and compare supplier quotes</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost" onClick={handleSendAll}>Send All RFQs</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'supplier-selection' })}>
            Review Quotes →
          </Button>
        </div>
      </div>

      <Card variant="elevated" className="mb-6">
        <CardHeader>
          <h3 className="text-xl font-bold">RFQ Composer</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Recipients</label>
              <div className="text-lg font-semibold">5 suppliers selected</div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Quantities</label>
              <div className="text-lg font-semibold">From BOM (3,200 items)</div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Payment Terms</label>
              <div className="text-lg font-semibold">Net-30</div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Delivery Window</label>
              <div className="text-lg font-semibold">Oct 1-15, 2024</div>
            </div>
          </div>
          <Button variant="primary" size="lg" className="w-full" onClick={handleSendAll}>
            Send RFQ to All Suppliers
          </Button>
        </CardContent>
      </Card>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Status Board</h3>
            <Badge variant="info">3 of 5 responded</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {rfqs.map((rfq) => (
              <div key={rfq.id} className="rfq-item p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{getStatusIcon(rfq.status)}</span>
                      <div>
                        <h4 className="font-semibold">{rfq.supplier}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <Badge variant={rfq.status === 'responded' ? 'success' : 'default'}>
                            {rfq.status.toUpperCase()}
                          </Badge>
                          {rfq.sentDate && <span>Sent: {rfq.sentDate}</span>}
                          {rfq.responseDate && <span>Responded: {rfq.responseDate}</span>}
                        </div>
                      </div>
                    </div>
                    
                    {rfq.quotedPrice && (
                      <div className="ml-10 p-3 bg-green-50 rounded">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-sm text-gray-600">Quoted Price:</span>
                            <div className="text-xl font-bold text-green-700">{rfq.quotedPrice}</div>
                          </div>
                          {rfq.validUntil && (
                            <div className="text-sm text-gray-600">
                              Valid until: {rfq.validUntil}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-4">
                    {rfq.status === 'draft' && (
                      <Button variant="primary" size="sm" onClick={() => handleSendRFQ(rfq.id)}>
                        Send RFQ
                      </Button>
                    )}
                    {rfq.status === 'responded' && (
                      <Button variant="success" size="sm">
                        View Details
                      </Button>
                    )}
                    {rfq.status === 'sent' && (
                      <Button variant="ghost" size="sm">
                        Send Reminder
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-3 gap-4 mt-6">
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">💰</div>
            <h4 className="font-semibold mb-1">Lowest Quote</h4>
            <div className="text-2xl font-bold text-green-600">$118,000</div>
            <p className="text-sm text-gray-600">Premium Lighting Co.</p>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">⏱️</div>
            <h4 className="font-semibold mb-1">Avg Response Time</h4>
            <div className="text-2xl font-bold text-blue-600">1.5 days</div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold mb-1">Price Range</h4>
            <div className="text-lg font-bold">$118k - $132k</div>
            <p className="text-sm text-gray-600">11% variance</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};