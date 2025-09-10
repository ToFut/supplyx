import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const SupplierSelectionStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [selections, setSelections] = useState([
    { id: '1', supplier: 'Premium Lighting Co.', category: 'Lighting', status: 'selected', reason: 'Best Price & Fastest Delivery' },
    { id: '2', supplier: 'Global Hospitality Solutions', category: 'Furniture', status: 'selected', reason: 'Best Quality' },
    { id: '3', supplier: 'Luxury Fixtures International', category: 'Fixtures', status: 'backup', reason: 'Backup Option' }
  ]);

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Supplier Selection</h2>
          <p className="stage-subtitle">Final supplier decisions</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Export Selection</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'digital-contract' })}>
            Approve & Continue →
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <h3 className="text-xl font-bold">Selection Matrix</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {selections.map(item => (
              <div key={item.id} className={`p-4 border-2 rounded-lg ${item.status === 'selected' ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.status === 'selected' ? '✅' : '⭕'}</span>
                    <div>
                      <h4 className="font-bold">{item.supplier} - {item.category}</h4>
                      <p className="text-sm text-gray-600">{item.reason}</p>
                    </div>
                  </div>
                  <Badge variant={item.status === 'selected' ? 'success' : 'default'}>
                    {item.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-4">
            <Button variant="success" size="lg" className="flex-1">Lock Selections</Button>
            <Button variant="primary" size="lg" className="flex-1">Approve & Continue</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};