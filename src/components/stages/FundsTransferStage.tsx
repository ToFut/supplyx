import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const FundsTransferStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [paymentStatus, setPaymentStatus] = useState('pending');
  const totalAmount = 375000;
  const depositPercent = 30;
  const depositAmount = totalAmount * (depositPercent / 100);

  const handleInitiateTransfer = () => {
    setPaymentStatus('processing');
    setTimeout(() => {
      setPaymentStatus('completed');
      updateState({ 
        projectData: { 
          ...state.projectData, 
          paymentStatus: 'completed',
          escrowAmount: depositAmount 
        }
      });
    }, 2000);
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Funds Transfer (Escrow)</h2>
          <p className="stage-subtitle">Secure payment processing</p>
        </div>
        <div className="stage-actions">
          <Button variant="primary" onClick={() => updateState({ currentStage: 'production-delivery' })}>
            Continue to Production →
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <h3 className="text-xl font-bold">Payment Panel</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Payment Method</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="method" defaultChecked />
                    <span>✓ Escrow</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="method" />
                    <span>Direct</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Total Project Value</label>
                <div className="text-2xl font-bold">${totalAmount.toLocaleString()}</div>
              </div>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-medium">Deposit Amount ({depositPercent}%)</span>
                <span className="text-2xl font-bold text-blue-700">${depositAmount.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Status:</span>
                {paymentStatus === 'pending' && <Badge variant="warning">⏳ Pending</Badge>}
                {paymentStatus === 'processing' && <Badge variant="info">⚡ Processing...</Badge>}
                {paymentStatus === 'completed' && <Badge variant="success">✅ Funds in Escrow</Badge>}
              </div>
            </div>
            
            {paymentStatus === 'pending' && (
              <Button variant="primary" size="lg" className="w-full" onClick={handleInitiateTransfer}>
                Initiate Transfer
              </Button>
            )}
            
            {paymentStatus === 'completed' && (
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <span className="text-2xl">✅</span>
                <h4 className="text-lg font-bold text-green-700 mt-2">Funds Successfully Secured in Escrow</h4>
                <p className="text-sm text-gray-600 mt-1">Production and logistics setup initiated</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};