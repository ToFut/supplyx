import React, { useState, useMemo } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { 
  TrendingUp,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  ArrowUpRight,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface ComplianceItem {
  id: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  timeframe: string;
  category: string;
  status: 'action-required' | 'review' | 'monitoring' | 'compliant';
}

export const KeyElementsStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const items: ComplianceItem[] = [
    {
      id: '1',
      priority: 'critical',
      title: 'Fire Safety Compliance',
      description: 'Corridor doors require 90-minute fire rating upgrade',
      impact: 'Safety & Legal Compliance',
      timeframe: '7-10 days',
      category: 'Safety',
      status: 'action-required'
    },
    {
      id: '2',
      priority: 'high',
      title: 'Material Compatibility',
      description: 'Moisture-sensitive materials in wet areas need replacement',
      impact: 'Durability & Warranty',
      timeframe: '3-5 days',
      category: 'Materials',
      status: 'action-required'
    },
    {
      id: '3',
      priority: 'medium',
      title: 'Accessibility Standards',
      description: 'ADA compliance review for fixtures and signage',
      impact: 'Regulatory Compliance',
      timeframe: '5-7 days',
      category: 'Accessibility',
      status: 'review'
    },
    {
      id: '4',
      priority: 'low',
      title: 'Climate Optimization',
      description: 'All materials validated for local environmental conditions',
      impact: 'Performance Verified',
      timeframe: 'Completed',
      category: 'Environmental',
      status: 'compliant'
    }
  ];

  const getPriorityStyles = (priority: string, isHovered: boolean) => {
    const baseStyles = "relative overflow-hidden transition-all duration-500 border";
    
    switch(priority) {
      case 'critical':
        return `${baseStyles} ${isHovered ? 
          'bg-gradient-to-br from-red-50 via-white to-red-50 border-red-300 shadow-xl shadow-red-100/50' : 
          'bg-white border-red-200 hover:border-red-300'}`;
      case 'high':
        return `${baseStyles} ${isHovered ? 
          'bg-gradient-to-br from-amber-50 via-white to-amber-50 border-amber-300 shadow-xl shadow-amber-100/50' : 
          'bg-white border-amber-200 hover:border-amber-300'}`;
      case 'medium':
        return `${baseStyles} ${isHovered ? 
          'bg-gradient-to-br from-blue-50 via-white to-blue-50 border-blue-300 shadow-xl shadow-blue-100/50' : 
          'bg-white border-blue-200 hover:border-blue-300'}`;
      case 'low':
        return `${baseStyles} ${isHovered ? 
          'bg-gradient-to-br from-emerald-50 via-white to-emerald-50 border-emerald-300 shadow-xl shadow-emerald-100/50' : 
          'bg-white border-emerald-200 hover:border-emerald-300'}`;
      default:
        return `${baseStyles} bg-white border-gray-200`;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'critical':
        return <Zap className="w-4 h-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'medium':
        return <TrendingUp className="w-4 h-4 text-blue-500" />;
      case 'low':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default:
        return null;
    }
  };

  const getPriorityDot = (priority: string) => {
    switch(priority) {
      case 'critical':
        return 'bg-red-500 animate-pulse';
      case 'high':
        return 'bg-amber-500';
      case 'medium':
        return 'bg-blue-500';
      case 'low':
        return 'bg-emerald-500';
      default:
        return 'bg-gray-400';
    }
  };

  const metrics = useMemo(() => {
    const critical = items.filter(i => i.priority === 'critical').length;
    const requiresAction = items.filter(i => i.status === 'action-required').length;
    const compliant = items.filter(i => i.status === 'compliant').length;
    const score = Math.round((compliant / items.length) * 100 + ((items.length - requiresAction) / items.length) * 50);
    
    return { critical, requiresAction, compliant, score };
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedPriority === 'all') return items;
    return items.filter(item => item.priority === selectedPriority);
  }, [selectedPriority]);

  return (
    <div className="stage-container max-w-7xl mx-auto">
      {/* Elegant Header */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-light text-gray-900 mb-2">
              Key Elements Analysis
            </h1>
            <p className="text-lg text-gray-500">
              Comprehensive compliance validation and risk assessment
            </p>
          </div>
          <Button
            variant="primary"
            className="group"
            onClick={() => updateState({ currentStage: 'supplier-review' })}
          >
            <span>Continue to Suppliers</span>
            <ArrowUpRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Button>
        </div>

        {/* Elegant Metrics Bar */}
        <div className="grid grid-cols-4 gap-6">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-200 to-purple-200 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <Card className="relative bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Sparkles className="w-5 h-5 text-violet-500" />
                  <span className="text-3xl font-light text-gray-900">{metrics.score}%</span>
                </div>
                <p className="text-sm text-gray-600">Compliance Score</p>
                <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-1000"
                    style={{ width: `${metrics.score}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-red-50 rounded-lg">
                  <Zap className="w-5 h-5 text-red-500" />
                </div>
                <span className="text-3xl font-light text-gray-900">{metrics.critical}</span>
              </div>
              <p className="text-sm text-gray-600">Critical Issues</p>
              <p className="text-xs text-red-500 mt-2">Immediate action required</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Shield className="w-5 h-5 text-amber-500" />
                </div>
                <span className="text-3xl font-light text-gray-900">{metrics.requiresAction}</span>
              </div>
              <p className="text-sm text-gray-600">Action Items</p>
              <p className="text-xs text-amber-500 mt-2">Pending resolution</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-emerald-50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
                <span className="text-3xl font-light text-gray-900">{metrics.compliant}</span>
              </div>
              <p className="text-sm text-gray-600">Compliant</p>
              <p className="text-xs text-emerald-500 mt-2">Validated & approved</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Priority Filter Pills */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setSelectedPriority('all')}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            selectedPriority === 'all'
              ? 'bg-gray-900 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          All Items
        </button>
        <button
          onClick={() => setSelectedPriority('critical')}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            selectedPriority === 'critical'
              ? 'bg-red-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-red-50 border border-red-200'
          }`}
        >
          Critical
        </button>
        <button
          onClick={() => setSelectedPriority('high')}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            selectedPriority === 'high'
              ? 'bg-amber-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-amber-50 border border-amber-200'
          }`}
        >
          High
        </button>
        <button
          onClick={() => setSelectedPriority('medium')}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            selectedPriority === 'medium'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-blue-50 border border-blue-200'
          }`}
        >
          Medium
        </button>
      </div>

      {/* Elegant Item Cards */}
      <div className="grid gap-4">
        {filteredItems.map((item, index) => (
          <Card
            key={item.id}
            className={getPriorityStyles(item.priority, hoveredCard === item.id)}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              animationDelay: `${index * 50}ms`,
              animation: 'fadeInUp 0.5s ease-out forwards'
            }}
          >
            <CardContent className="p-8">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Priority Badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-2 h-2 rounded-full ${getPriorityDot(item.priority)}`} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {item.priority} PRIORITY
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs uppercase tracking-wider text-gray-500">
                      {item.category}
                    </span>
                  </div>

                  {/* Title and Description */}
                  <h3 className="text-2xl font-light text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-2xl">
                    {item.description}
                  </p>

                  {/* Impact and Timeline */}
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        <span className="font-medium">Impact:</span> {item.impact}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        <span className="font-medium">Timeline:</span> {item.timeframe}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Area */}
                <div className="flex items-center gap-4 ml-8">
                  {item.status === 'action-required' && (
                    <Button
                      variant={item.priority === 'critical' ? 'danger' : 'secondary'}
                      className="group"
                    >
                      <span>Take Action</span>
                      <ChevronRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  )}
                  {item.status === 'review' && (
                    <Button variant="ghost" className="group">
                      <span>Review Details</span>
                      <ChevronRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  )}
                  {item.status === 'compliant' && (
                    <div className="flex items-center gap-2 px-4 py-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span className="text-sm font-medium text-emerald-600">Compliant</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Hover Effect - Decorative Line */}
              <div 
                className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r transition-all duration-500 ${
                  hoveredCard === item.id ? 'w-full' : 'w-0'
                } ${
                  item.priority === 'critical' ? 'from-red-400 to-red-500' :
                  item.priority === 'high' ? 'from-amber-400 to-amber-500' :
                  item.priority === 'medium' ? 'from-blue-400 to-blue-500' :
                  'from-emerald-400 to-emerald-500'
                }`}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Elegant Footer Actions */}
      <div className="mt-12 flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl">
        <div>
          <p className="text-sm text-gray-600 mb-1">
            {metrics.requiresAction} items require your attention
          </p>
          <p className="text-xs text-gray-500">
            Estimated completion time: 2-3 weeks
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm">
            Export Report
          </Button>
          <Button variant="secondary" size="sm">
            Schedule Review
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};