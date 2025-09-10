import { useState } from 'react'
import { useAppState } from '../context/AppStateContext'

interface SidebarProps {
  currentView: string
  onViewChange: (view: string) => void
}

interface WorkflowStage {
  id: string
  name: string
  shortName: string
  icon: string
  description: string
  status: 'completed' | 'current' | 'upcoming' | 'locked'
}

interface NavSection {
  id: string
  title: string
  icon: string
  items: NavItem[]
}

interface NavItem {
  id: string
  icon: string
  label: string
  badge?: number
}

const mainNavSections: NavSection[] = [
  {
    id: 'main',
    title: 'Main',
    icon: '🏠',
    items: [
      { id: 'home', icon: '🏠', label: 'Dashboard' },
      { id: 'projects', icon: '📁', label: 'Projects' },
    ]
  },
  {
    id: 'operations',
    title: 'Operations',
    icon: '⚙️',
    items: [
      { id: 'orders', icon: '📦', label: 'Orders' },
      { id: 'suppliers', icon: '🏭', label: 'Suppliers' },
    ]
  }
]

const getWorkflowStages = (currentStage: string): WorkflowStage[] => {
  const stages: WorkflowStage[] = [
    {
      id: 'upload-parsing',
      name: 'File Upload & Parsing',
      shortName: 'Upload',
      icon: '📁',
      description: 'Upload & parse project files',
      status: 'completed'
    },
    {
      id: 'key-elements',
      name: 'Key Elements Analysis',
      shortName: 'Analysis',
      icon: '🔍',
      description: 'Compliance & code analysis',
      status: 'completed'
    },
    {
      id: 'supplier-review',
      name: 'Supplier Review',
      shortName: 'Review',
      icon: '👥',
      description: 'Find qualified suppliers',
      status: 'completed'
    },
    {
      id: 'supplier-comparison',
      name: 'Supplier Comparison',
      shortName: 'Compare',
      icon: '⚖️',
      description: 'Compare supplier options',
      status: 'current'
    },
    {
      id: 'sample-requests',
      name: 'Sample Requests',
      shortName: 'Samples',
      icon: '📦',
      description: 'Request product samples',
      status: 'upcoming'
    },
    {
      id: 'rfq-bidding',
      name: 'RFQ Bidding',
      shortName: 'RFQ',
      icon: '📨',
      description: 'Send RFQ to suppliers',
      status: 'upcoming'
    },
    {
      id: 'supplier-selection',
      name: 'Supplier Selection',
      shortName: 'Select',
      icon: '✅',
      description: 'Select winning suppliers',
      status: 'upcoming'
    },
    {
      id: 'digital-contract',
      name: 'Digital Contracts',
      shortName: 'Contract',
      icon: '📄',
      description: 'Digital contract signing',
      status: 'upcoming'
    },
    {
      id: 'funds-transfer',
      name: 'Funds Transfer',
      shortName: 'Payment',
      icon: '💳',
      description: 'Secure escrow payment',
      status: 'upcoming'
    },
    {
      id: 'production-delivery',
      name: 'Production & Delivery',
      shortName: 'Production',
      icon: '🏭',
      description: 'Track production progress',
      status: 'upcoming'
    },
    {
      id: 'shipment-tracking',
      name: 'Shipment Tracking',
      shortName: 'Shipping',
      icon: '🚚',
      description: 'Track shipments',
      status: 'upcoming'
    },
    {
      id: 'defect-management',
      name: 'Defect Management',
      shortName: 'Quality',
      icon: '🔍',
      description: 'Quality & defect management',
      status: 'upcoming'
    }
  ]

  // Calculate status based on current stage
  const stageOrder = stages.map(s => s.id)
  const currentIndex = stageOrder.indexOf(currentStage)

  return stages.map((stage, index) => ({
    ...stage,
    status: index < currentIndex ? 'completed' : 
            index === currentIndex ? 'current' : 'upcoming'
  }))
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const { state, updateState } = useAppState()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string>('workflow')

  const workflowStages = getWorkflowStages(state.currentStage)
  const currentStageIndex = workflowStages.findIndex(stage => stage.status === 'current')
  const progressPercentage = Math.round(((currentStageIndex + 1) / workflowStages.length) * 100)

  const handleStageClick = (stageId: string) => {
    const stage = workflowStages.find(s => s.id === stageId)
    if (stage && (stage.status === 'completed' || stage.status === 'current')) {
      updateState({ currentStage: stageId })
    }
  }

  const toggleSection = (sectionId: string) => {
    if (isCollapsed) return
    setExpandedSection(expandedSection === sectionId ? '' : sectionId)
  }

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed)
    if (!isCollapsed) {
      setExpandedSection('')
    } else {
      setExpandedSection('workflow')
    }
  }

  return (
    <nav className={`elegant-sidebar ${isCollapsed ? 'collapsed' : 'expanded'}`}>
      {/* Collapse Toggle */}
      <button className="sidebar-toggle" onClick={toggleSidebar} title={isCollapsed ? 'Expand' : 'Collapse'}>
        {isCollapsed ? '→' : '←'}
      </button>

      {/* Logo & Brand */}
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">
            <span className="logo-gradient">SX</span>
          </div>
          {!isCollapsed && (
            <div className="logo-text">
              <span className="brand-name">SupplyX</span>
              <span className="brand-tagline">AI Procurement</span>
            </div>
          )}
        </div>
      </div>

      {/* Compact Progress */}
      {state.projectActive && (
        <div className="compact-progress">
          {!isCollapsed && (
            <div className="progress-info">
              <span className="progress-title">Progress</span>
              <span className="progress-percentage">{progressPercentage}%</span>
            </div>
          )}
          <div className="progress-ring">
            <div className="progress-value" style={{ '--progress': progressPercentage } as React.CSSProperties}>
              {isCollapsed && <span className="progress-text">{progressPercentage}%</span>}
            </div>
          </div>
        </div>
      )}

      <div className="sidebar-content">
        {/* Main Navigation - Compact Icons */}
        {!isCollapsed && (
          <div className="nav-section">
            <div className="section-header" onClick={() => toggleSection('main')}>
              <span className="section-icon">🏠</span>
              <span className="section-title">Navigation</span>
              <span className={`expand-icon ${expandedSection === 'main' ? 'expanded' : ''}`}>▼</span>
            </div>
            {expandedSection === 'main' && (
              <div className="section-items">
                {mainNavSections.flatMap(section => section.items).map((item) => (
                  <div
                    key={item.id}
                    className={`nav-item compact ${currentView === item.id ? 'active' : ''}`}
                    onClick={() => onViewChange(item.id)}
                  >
                    <span className="item-icon">{item.icon}</span>
                    <span className="item-label">{item.label}</span>
                    {item.id === 'home' && state.alertCount > 0 && (
                      <span className="nav-badge">{state.alertCount}</span>
                    )}
                    {item.id === 'orders' && state.orders.length > 0 && (
                      <span className="nav-badge">{state.orders.length}</span>
                    )}
                    {item.id === 'suppliers' && state.suppliers.length > 0 && (
                      <span className="nav-badge">{state.suppliers.length}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Workflow Stages - Always Visible */}
        {state.projectActive && (
          <div className="workflow-container">
            {!isCollapsed && (
              <div className="workflow-header">
                <span className="workflow-title">Workflow Stages</span>
                <span className="stage-counter">{currentStageIndex + 1}/12</span>
              </div>
            )}
            
            <div className="workflow-stages compact">
              {workflowStages.map((stage, index) => (
                <div
                  key={stage.id}
                  className={`stage-item compact ${stage.status} ${stage.id === state.currentStage ? 'active' : ''}`}
                  onClick={() => handleStageClick(stage.id)}
                  title={isCollapsed ? `${stage.name} - ${stage.description}` : ''}
                >
                  <div className="stage-indicator">
                    <div className="stage-number">{index + 1}</div>
                    <div className="stage-icon">
                      {stage.status === 'completed' ? '✓' : stage.icon}
                    </div>
                  </div>
                  
                  {!isCollapsed && (
                    <div className="stage-info">
                      <div className="stage-name">{stage.shortName}</div>
                      <div className="stage-description">{stage.description}</div>
                    </div>
                  )}
                  
                  <div className="stage-status">
                    {stage.status === 'completed' && <div className="status-dot completed" />}
                    {stage.status === 'current' && <div className="status-dot current" />}
                    {stage.status === 'upcoming' && <div className="status-dot upcoming" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Compact Footer */}
      <div className="sidebar-footer">
        {!isCollapsed ? (
          <>
            <div className="quick-actions">
              <button 
                className="action-btn"
                title="Reset Demo"
                onClick={() => {
                  updateState({ 
                    currentStage: 'idle',
                    projectActive: false,
                    suppliers: [],
                    orders: [],
                    alertCount: 0 
                  })
                  onViewChange('home')
                }}
              >
                🔄 Reset
              </button>
              <button className="action-btn" title="Settings">⚙️</button>
            </div>
            <div className="user-info compact">
              <div className="user-avatar">👤</div>
              <div className="user-details">
                <span className="user-name">Demo User</span>
              </div>
            </div>
          </>
        ) : (
          <div className="collapsed-actions">
            <button className="icon-btn" title="Reset Demo">🔄</button>
            <button className="icon-btn" title="Settings">⚙️</button>
            <button className="icon-btn" title="User">👤</button>
          </div>
        )}
      </div>
    </nav>
  )
}