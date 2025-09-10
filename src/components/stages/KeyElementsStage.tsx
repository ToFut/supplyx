import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ComplianceItem {
  type: 'warning' | 'error' | 'success' | 'info';
  icon: string;
  title: string;
  count: number;
  items?: string[];
  action?: string;
}

export const KeyElementsStage: React.FC = () => {
  const { state, updateState } = useAppState();

  const complianceItems: ComplianceItem[] = [
    {
      type: 'warning',
      icon: '⚠️',
      title: 'Humidity Risk',
      count: 2,
      items: ['Wood veneer in Bathrooms', 'Laminate in Pool area'],
      action: 'View Alternates'
    },
    {
      type: 'error',
      icon: '🔥',
      title: 'Fire Rating Gap',
      count: 1,
      items: ['Corridor doors missing 90-min rating'],
      action: 'Apply Fixes'
    },
    {
      type: 'info',
      icon: '♿',
      title: 'ADA Compliance',
      count: 3,
      items: ['Bathroom fixtures', 'Door handles', 'Signage'],
      action: 'Review Requirements'
    },
    {
      type: 'success',
      icon: '✅',
      title: 'Climate Compatible',
      count: 0,
      items: ['All materials suitable for local climate'],
      action: null
    },
    {
      type: 'warning',
      icon: '⚠️',
      title: 'Local Code Issue',
      count: 1,
      items: ['Electrical outlets spacing in kitchen'],
      action: 'View Code'
    }
  ];

  const getVariant = (type: string) => {
    switch(type) {
      case 'warning': return 'warning';
      case 'error': return 'danger';
      case 'success': return 'success';
      case 'info': return 'info';
      default: return 'default';
    }
  };

  const handleAction = (action: string | null) => {
    if (action === 'View Alternates') {
      updateState({
        projectData: {
          ...state.projectData,
          keyElements: complianceItems,
          showAlternates: true
        }
      });
    }
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Key Elements Analysis</h2>
          <p className="stage-subtitle">Compliance and compatibility validation</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Export Report</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'supplier-review' })}>
            Continue to Suppliers →
          </Button>
        </div>
      </div>

      <div className="highlights-board">
        <Card variant="elevated" className="mb-4">
          <CardHeader>
            <h3 className="text-xl font-bold">Highlights Board</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4">
              {complianceItems.map((item, index) => (
                <div 
                  key={index}
                  className={`compliance-item p-4 rounded-lg border-l-4 ${
                    item.type === 'error' ? 'border-red-500 bg-red-50' :
                    item.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
                    item.type === 'success' ? 'border-green-500 bg-green-50' :
                    'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <h4 className="text-lg font-semibold">{item.title}</h4>
                        {item.count > 0 && (
                          <Badge variant={getVariant(item.type)} size="sm">
                            {item.count} {item.count === 1 ? 'item' : 'items'}
                          </Badge>
                        )}
                      </div>
                      {item.items && item.items.length > 0 && (
                        <ul className="ml-10 text-sm text-gray-700">
                          {item.items.map((subItem, idx) => (
                            <li key={idx} className="mb-1">• {subItem}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {item.action && (
                      <Button 
                        variant={item.type === 'error' ? 'danger' : 'secondary'}
                        size="sm"
                        onClick={() => handleAction(item.action)}
                      >
                        {item.action}
                      </Button>
                    )}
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
              <h4 className="font-semibold mb-1">Compliance Score</h4>
              <div className="text-2xl font-bold text-green-600">94%</div>
              <p className="text-sm text-gray-600">6 issues to address</p>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="text-center">
              <div className="text-3xl mb-2">🌡️</div>
              <h4 className="font-semibold mb-1">Climate Match</h4>
              <div className="text-2xl font-bold text-green-600">100%</div>
              <p className="text-sm text-gray-600">All materials suitable</p>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="text-center">
              <div className="text-3xl mb-2">📋</div>
              <h4 className="font-semibold mb-1">Code Compliance</h4>
              <div className="text-2xl font-bold text-yellow-600">95%</div>
              <p className="text-sm text-gray-600">1 code issue found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};