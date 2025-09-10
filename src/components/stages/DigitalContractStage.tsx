import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const DigitalContractStage: React.FC = () => {
  const { state, updateState } = useAppState();

  const contracts = [
    { id: '1', supplier: 'Premium Lighting Co.', status: 'ready', fileName: 'Contract_PremiumLighting_2024.pdf' },
    { id: '2', supplier: 'Global Hospitality Solutions', status: 'ready', fileName: 'Contract_GlobalHospitality_2024.pdf' }
  ];

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Digital Contract</h2>
          <p className="stage-subtitle">Review and sign supplier contracts</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Download All</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'funds-transfer' })}>
            Continue to Payment →
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <h3 className="text-xl font-bold">Contract Preview</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {contracts.map(contract => (
              <div key={contract.id} className="contract-item p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">📄</span>
                    <div>
                      <h4 className="font-semibold">{contract.fileName}</h4>
                      <p className="text-sm text-gray-600">{contract.supplier}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">Preview</Button>
                    <Button variant="ghost" size="sm">Download</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-4">
            <Button variant="success" size="lg" className="flex-1">
              Send to DocuSign
            </Button>
            <Button variant="secondary" size="lg" className="flex-1">
              Review First
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};