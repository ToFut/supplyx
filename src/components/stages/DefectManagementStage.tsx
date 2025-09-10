import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const DefectManagementStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [isScanning, setIsScanning] = useState(false);
  
  const defects = [
    { id: 'D-1042', item: 'Lobby Chandelier', issue: 'Scratch on finish', status: 'in-progress', severity: 'medium' },
    { id: 'D-1041', item: 'Wall Sconce #12', issue: 'Wrong color delivered', status: 'resolved', severity: 'high' },
    { id: 'D-1040', item: 'Floor Lamp Base', issue: 'Damaged in transit', status: 'rma-issued', severity: 'high' }
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      alert('Barcode scanned! Opening item details...');
    }, 2000);
  };

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Defect Management</h2>
          <p className="stage-subtitle">Barcode-driven issue tracking</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">View All Defects</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'complete' })}>
            Complete Project →
          </Button>
        </div>
      </div>

      <Card variant="elevated" className="mb-6">
        <CardHeader>
          <h3 className="text-xl font-bold">Barcode Scanner</h3>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            {isScanning ? (
              <>
                <div className="text-6xl mb-4 animate-pulse">📸</div>
                <h4 className="text-xl font-semibold mb-2">Scanning...</h4>
                <p className="text-gray-600">Point camera at barcode</p>
              </>
            ) : (
              <>
                <div className="text-6xl mb-4">📷</div>
                <h4 className="text-xl font-semibold mb-2">Scan Barcode</h4>
                <p className="text-gray-600 mb-4">Point at box/pallet/item to open details</p>
                <Button variant="primary" size="lg" onClick={handleScan}>
                  Activate Scanner
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Recent Defects</h3>
            <Badge variant="warning">3 active issues</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {defects.map(defect => (
              <div key={defect.id} className="defect-item p-4 border rounded-lg">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-bold">{defect.id}</h4>
                      <Badge variant={getSeverityColor(defect.severity)}>
                        {defect.severity.toUpperCase()}
                      </Badge>
                      <Badge variant={
                        defect.status === 'resolved' ? 'success' :
                        defect.status === 'in-progress' ? 'warning' : 'info'
                      }>
                        {defect.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <p className="font-medium">{defect.item}</p>
                    <p className="text-sm text-gray-600">{defect.issue}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">View Details</Button>
                    {defect.status === 'in-progress' && (
                      <Button variant="success" size="sm">Resolve</Button>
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
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold mb-1">Defect Rate</h4>
            <div className="text-2xl font-bold text-green-600">1.8%</div>
            <p className="text-sm text-gray-600">Below target</p>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">⏱️</div>
            <h4 className="font-semibold mb-1">Avg Resolution</h4>
            <div className="text-2xl font-bold text-blue-600">2.5 days</div>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="text-center">
            <div className="text-3xl mb-2">✅</div>
            <h4 className="font-semibold mb-1">Resolved</h4>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-sm text-gray-600">This month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};