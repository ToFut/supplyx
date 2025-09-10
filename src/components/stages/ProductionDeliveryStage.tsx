import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';

export const ProductionDeliveryStage: React.FC = () => {
  const { state, updateState } = useAppState();
  
  const suppliers = [
    { name: 'Premium Lighting Co.', progress: 45, eta: '6 weeks', status: 'on-track' },
    { name: 'Global Hospitality Solutions', progress: 32, eta: '7 weeks', status: 'on-track' },
    { name: 'Luxury Fixtures International', progress: 58, eta: '5 weeks', status: 'ahead' }
  ];

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Production & Delivery Status</h2>
          <p className="stage-subtitle">Live production timeline tracking</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Request Photos</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'shipment-tracking' })}>
            View Shipments →
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <h3 className="text-xl font-bold">Production Timeline</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {suppliers.map((supplier, index) => (
              <div key={index} className="production-item">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold">{supplier.name}</h4>
                  <div className="flex items-center gap-3">
                    <Badge variant={supplier.status === 'ahead' ? 'success' : 'info'}>
                      {supplier.status === 'ahead' ? 'Ahead of Schedule' : 'On Track'}
                    </Badge>
                    <span className="text-sm text-gray-600">ETA: {supplier.eta}</span>
                  </div>
                </div>
                <ProgressBar value={supplier.progress} animated showValue />
                <div className="flex gap-2 mt-2">
                  <Button variant="ghost" size="sm">Request Photos</Button>
                  <Button variant="ghost" size="sm">Schedule QA</Button>
                  {supplier.progress < 50 && <Button variant="ghost" size="sm">Flag Issue</Button>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-3 gap-4 mt-6">
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold mb-1">Avg Completion</h4>
            <div className="text-2xl font-bold text-blue-600">45%</div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">⏱️</div>
            <h4 className="font-semibold mb-1">Est. Completion</h4>
            <div className="text-2xl font-bold text-green-600">6 weeks</div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">✅</div>
            <h4 className="font-semibold mb-1">QA Checks</h4>
            <div className="text-2xl font-bold">0/3</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};