import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ComparisonMetric {
  label: string;
  supplierA: string | number;
  supplierB: string | number;
  supplierC: string | number;
  highlight?: 'A' | 'B' | 'C';
}

export const SupplierComparisonStage: React.FC = () => {
  const { state, updateState } = useAppState();

  const metrics: ComparisonMetric[] = [
    { label: 'Price', supplierA: '$125,000', supplierB: '$118,000', supplierC: '$132,000', highlight: 'B' },
    { label: 'Lead Time', supplierA: '6 weeks', supplierB: '4 weeks', supplierC: '8 weeks', highlight: 'B' },
    { label: 'Quality', supplierA: '★★★★☆', supplierB: '★★★★★', supplierC: '★★★★☆', highlight: 'B' },
    { label: 'Match %', supplierA: '95%', supplierB: '92%', supplierC: '88%', highlight: 'A' },
    { label: 'Distance', supplierA: '3000km', supplierB: '2000km', supplierC: '4500km', highlight: 'B' },
    { label: 'Certifications', supplierA: '3', supplierB: '2', supplierC: '3', highlight: 'A' },
    { label: 'Past Projects', supplierA: '12', supplierB: '8', supplierC: '15', highlight: 'C' },
    { label: 'Response Time', supplierA: '2 hours', supplierB: '1 hour', supplierC: '4 hours', highlight: 'B' }
  ];

  const suppliers = [
    { id: 'A', name: 'Global Hospitality', color: 'blue' },
    { id: 'B', name: 'Premium Lighting', color: 'green' },
    { id: 'C', name: 'Luxury Fixtures', color: 'purple' }
  ];

  const getCellClass = (metric: ComparisonMetric, supplier: 'A' | 'B' | 'C') => {
    if (metric.highlight === supplier) {
      return 'bg-green-50 font-bold text-green-700';
    }
    return '';
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">Supplier Comparison</h2>
          <p className="stage-subtitle">Side-by-side evaluation of top suppliers</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost">Export PDF</Button>
          <Button variant="primary" onClick={() => updateState({ currentStage: 'sample-requests' })}>
            Request Samples →
          </Button>
        </div>
      </div>

      <Card variant="elevated" className="mb-6">
        <CardHeader>
          <h3 className="text-xl font-bold">Comparison Grid</h3>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full comparison-table">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-4">Criteria</th>
                  {suppliers.map(supplier => (
                    <th key={supplier.id} className="text-center p-4">
                      <div className="font-bold">{supplier.name}</div>
                      <Badge variant="default" size="sm">Supplier {supplier.id}</Badge>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {metrics.map((metric, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">{metric.label}</td>
                    <td className={`p-4 text-center ${getCellClass(metric, 'A')}`}>
                      {metric.supplierA}
                    </td>
                    <td className={`p-4 text-center ${getCellClass(metric, 'B')}`}>
                      {metric.supplierB}
                    </td>
                    <td className={`p-4 text-center ${getCellClass(metric, 'C')}`}>
                      {metric.supplierC}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-3 gap-4 mb-6">
        <Card variant="bordered" className="border-blue-500">
          <CardContent>
            <h4 className="font-bold mb-2">Global Hospitality</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Best Match Score</span>
                <Badge variant="success">95%</Badge>
              </div>
              <div className="flex justify-between">
                <span>Total Score</span>
                <span className="font-bold">85/100</span>
              </div>
              <Button variant="secondary" size="sm" className="w-full mt-3">
                Select This Supplier
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card variant="bordered" className="border-green-500 ring-2 ring-green-200">
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold">Premium Lighting</h4>
              <Badge variant="success">RECOMMENDED</Badge>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Best Overall Value</span>
                <Badge variant="success">11% cheaper</Badge>
              </div>
              <div className="flex justify-between">
                <span>Fastest Delivery</span>
                <Badge variant="info">3 weeks faster</Badge>
              </div>
              <Button variant="primary" size="sm" className="w-full mt-3">
                Select This Supplier
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card variant="bordered" className="border-purple-500">
          <CardContent>
            <h4 className="font-bold mb-2">Luxury Fixtures</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Most Experience</span>
                <Badge variant="info">15 projects</Badge>
              </div>
              <div className="flex justify-between">
                <span>Total Score</span>
                <span className="font-bold">78/100</span>
              </div>
              <Button variant="secondary" size="sm" className="w-full mt-3">
                Select This Supplier
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card variant="ghost">
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-lg">AI Recommendation</h4>
              <p className="text-gray-600">
                Premium Lighting offers the best balance: 11% cheaper than Supplier A and 3 weeks faster delivery.
                Quality rating is highest at 5 stars with proven track record in Miami projects.
              </p>
            </div>
            <Button variant="success" size="lg">
              Accept Recommendation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};