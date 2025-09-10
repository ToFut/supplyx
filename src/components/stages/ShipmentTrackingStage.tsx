import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const ShipmentTrackingStage: React.FC = () => {
  const { state, updateState } = useAppState();

  const trackingSteps = [
    { label: 'Pickup', icon: '🏭', status: 'completed' },
    { label: 'Export', icon: '✈️', status: 'completed' },
    { label: 'Transit', icon: '🚢', status: 'active' },
    { label: 'Customs', icon: '🚚', status: 'pending' },
    { label: 'Site', icon: '🏗️', status: 'pending' }
  ];

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Shipment Tracking</h2>
          <p className="stage-subtitle">End-to-end logistics visibility</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Set Alerts</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'defect-management' })}>
            Continue to Inspection →
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <h3 className="text-xl font-bold">Logistics Map</h3>
        </CardHeader>
        <CardContent>
          <div className="shipment-tracker mb-6">
            <div className="flex items-center justify-between mb-4">
              {trackingSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className={`text-3xl mb-2 ${
                    step.status === 'completed' ? 'opacity-100' : 
                    step.status === 'active' ? 'animate-pulse' : 'opacity-50'
                  }`}>
                    {step.icon}
                  </div>
                  <span className={`text-sm font-medium ${
                    step.status === 'completed' ? 'text-green-600' :
                    step.status === 'active' ? 'text-blue-600' : 'text-gray-400'
                  }`}>
                    {step.label}
                  </span>
                  <div className={`w-full h-1 mt-2 ${
                    step.status === 'completed' ? 'bg-green-500' :
                    step.status === 'active' ? 'bg-blue-500' : 'bg-gray-300'
                  }`} />
                </div>
              ))}
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold">Current Status: In Transit</h4>
                  <p className="text-sm text-gray-600">Pacific Ocean - 2,500km from destination</p>
                </div>
                <Badge variant="info">⚡ LIVE</Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Tracking Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tracking #:</span>
                  <span className="font-mono">DHL 123-456-789</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ETA:</span>
                  <span className="font-semibold">Sep 28, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Container:</span>
                  <span>MSKU-1234567</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Documents</h4>
              <div className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  📄 Bill of Lading
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  📄 Packing List
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  📄 Commercial Invoice
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};