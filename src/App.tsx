import { useState, useEffect, useRef } from 'react'
import { AppStateProvider, useAppState } from './context/AppStateContext'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import ChatPanel from './components/ChatPanel'
import Dashboard from './components/Dashboard'
import { UploadWorkflow } from './components/UploadWorkflow'
import { WelcomeHero } from './components/WelcomeHero'
import { Card, CardContent, CardHeader, Button, Badge, StatusBadge, ProgressBar } from './components/ui'

// Import all stage components
import { 
  FileUploadStage,
  KeyElementsStage,
  SupplierReviewStage,
  SupplierComparisonStage,
  SampleRequestsStage,
  RFQBiddingStage,
  SupplierSelectionStage,
  DigitalContractStage,
  FundsTransferStage,
  ProductionDeliveryStage,
  ShipmentTrackingStage,
  DefectManagementStage
} from './components/stages'

import './App.css'

function AppContent() {
  const { state, updateState } = useAppState()
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [extractedData, setExtractedData] = useState<any>(null)
  const [selectedSuppliers, setSelectedSuppliers] = useState<Set<string>>(new Set())
  const simulationTimeouts = useRef<NodeJS.Timeout[]>([])
  const [simulationProgress, setSimulationProgress] = useState<number>(0)
  const [demoRunning, setDemoRunning] = useState(false)
  const [manualMode, setManualMode] = useState(false)

  // Clear timeouts function
  const clearAllTimeouts = () => {
    simulationTimeouts.current.forEach(timeout => clearTimeout(timeout))
    simulationTimeouts.current = []
  }

  // Handle simulation pause/play
  useEffect(() => {
    if (!demoRunning) return
    
    if (state.isSimulationPaused) {
      // Clear all timeouts when paused
      clearAllTimeouts()
    } else if (simulationProgress > 0) {
      // Resume from current progress when unpaused (only if we've started)
      runSimulationFromStep(simulationProgress)
    }
  }, [state.isSimulationPaused])

  const handleViewChange = (view: string) => {
    updateState({ currentView: view })
  }

  const handleFileUpload = (files: FileList) => {
    const fileArray = Array.from(files)
    setUploadedFiles(fileArray)
    
    // Always use the demo flow when files are uploaded
    updateState({ 
      currentStage: 'upload-parsing',
      projectActive: true 
    })
    setSimulationProgress(1)
    
    // Directly move to key-elements after a delay, no intermediate stage
    setTimeout(() => {
      const mockExtracted = {
        items: [
          { id: 1, name: 'King Size Beds', quantity: 150, specs: 'Luxury comfort, 180x200cm', zone: 'Guest Rooms' },
          { id: 2, name: 'Work Desks', quantity: 150, specs: 'Modern design with cable management', zone: 'Guest Rooms' },
          { id: 3, name: 'Smart TVs', quantity: 150, specs: '55" 4K displays with mounting', zone: 'Guest Rooms' },
          { id: 4, name: 'Bathroom Fixtures', quantity: 150, specs: 'Premium chrome finish set', zone: 'Bathrooms' },
          { id: 5, name: 'Lobby Seating', quantity: 45, specs: 'Fire-rated upholstery', zone: 'Lobby' }
        ],
        totalItems: 5,
        totalUnits: 645
      }
      setExtractedData(mockExtracted)
      updateState({ 
        currentStage: 'key-elements',
        extractedItems: mockExtracted.items.length 
      })
      setSimulationProgress(2)
    }, 4000)
  }

  const handleStartMatching = () => {
    setIsProcessing(true)
    updateState({ currentStage: 'matching' })
    
    // Simulate supplier matching
    setTimeout(() => {
      const mockSuppliers = [
        {
          id: 's1',
          name: 'Global Hospitality Supplies',
          rating: 4.8,
          location: 'Shanghai, China',
          responseTime: '2 hours',
          specialties: ['Furniture', 'Electronics'],
          matchScore: 95
        },
        {
          id: 's2',
          name: 'Premium Hotel Solutions',
          rating: 4.9,
          location: 'Istanbul, Turkey',
          responseTime: '4 hours',
          specialties: ['Bedding', 'Furniture'],
          matchScore: 92
        },
        {
          id: 's3',
          name: 'European Fixtures Co',
          rating: 4.7,
          location: 'Milan, Italy',
          responseTime: '6 hours',
          specialties: ['Bathroom', 'Fixtures'],
          matchScore: 88
        }
      ]
      updateState({ 
        suppliers: mockSuppliers,
        currentStage: 'matched',
        alertCount: 3
      })
      setIsProcessing(false)
    }, 4000)
  }

  const handleSendRFQ = () => {
    if (selectedSuppliers.size === 0) {
      alert('Please select at least one supplier')
      return
    }
    
    updateState({ currentStage: 'rfq-sent' })
    
    // Simulate receiving quotes
    setTimeout(() => {
      const mockOrders = [
        {
          id: 'PO-2024-001',
          supplier: 'Global Hospitality Supplies',
          items: 3,
          total: '$125,000',
          status: 'pending',
          deliveryDate: '2024-03-15'
        },
        {
          id: 'PO-2024-002',
          supplier: 'Premium Hotel Solutions',
          items: 2,
          total: '$89,000',
          status: 'pending',
          deliveryDate: '2024-03-20'
        }
      ]
      updateState({ 
        orders: mockOrders,
        currentStage: 'quotes-received',
        alertCount: 2
      })
    }, 3000)
  }

  const executeSimulationStep = (stepIndex: number) => {
    const simulationSteps = getSimulationSteps()
    if (stepIndex < simulationSteps.length) {
      simulationSteps[stepIndex].action()
    }
  }

  const handleNextStep = () => {
    if (simulationProgress < 11) {
      executeSimulationStep(simulationProgress)
    }
  }

  const getSimulationSteps = () => [
    { delay: 1000, action: () => {
      const mockFiles = [new File([''], 'hotel_renovation_plans.pdf')]
      setUploadedFiles(mockFiles)
      updateState({ currentStage: 'upload-parsing' })
      setSimulationProgress(1)
    }},
    { delay: 4000, action: () => {
      const mockExtracted = {
        items: [
          { id: 1, name: 'King Size Beds', quantity: 150, specs: 'Luxury comfort, 180x200cm', zone: 'Guest Rooms' },
          { id: 2, name: 'Work Desks', quantity: 150, specs: 'Modern design with cable management', zone: 'Guest Rooms' },
          { id: 3, name: 'Smart TVs', quantity: 150, specs: '55" 4K displays with mounting', zone: 'Guest Rooms' },
          { id: 4, name: 'Bathroom Fixtures', quantity: 150, specs: 'Premium chrome finish set', zone: 'Bathrooms' },
          { id: 5, name: 'Lobby Seating', quantity: 45, specs: 'Fire-rated upholstery', zone: 'Lobby' }
        ],
        totalItems: 5,
        totalUnits: 645
      }
      setExtractedData(mockExtracted)
      updateState({ 
        currentStage: 'key-elements',
        extractedItems: mockExtracted.items.length 
      })
      setSimulationProgress(2)
    }},
    { delay: 7000, action: () => {
      updateState({ currentStage: 'supplier-review' })
      setSimulationProgress(3)
    }},
    { delay: 9000, action: () => {
      const mockSuppliers = [
        {
          id: 's1',
          name: 'Global Hospitality Supplies',
          rating: 4.8,
          location: 'Shanghai, China',
          responseTime: '2 hours',
          specialties: ['Furniture', 'Electronics'],
          matchScore: 95,
          leadTime: '6 weeks',
          price: '$1,250,000'
        },
        {
          id: 's2',
          name: 'Premium Hotel Solutions',
          rating: 4.9,
          location: 'Istanbul, Turkey',
          responseTime: '4 hours',
          specialties: ['Bedding', 'Furniture'],
          matchScore: 92,
          leadTime: '4 weeks',
          price: '$1,180,000'
        },
        {
          id: 's3',
          name: 'European Fixtures Co',
          rating: 4.7,
          location: 'Milan, Italy',
          responseTime: '6 hours',
          specialties: ['Bathroom', 'Fixtures'],
          matchScore: 88,
          leadTime: '8 weeks',
          price: '$1,320,000'
        }
      ]
      updateState({ 
        suppliers: mockSuppliers,
        currentStage: 'supplier-comparison'
      })
      setSimulationProgress(4)
    }},
    { delay: 12000, action: () => {
      updateState({ currentStage: 'rfq-bidding', alertCount: 3 })
      setSimulationProgress(5)
    }},
    { delay: 16000, action: () => {
      const mockQuotes = [
        { supplierId: 's1', totalCost: '$1,225,000', leadTime: '6 weeks', terms: 'Net-30' },
        { supplierId: 's2', totalCost: '$1,165,000', leadTime: '5 weeks', terms: 'Net-45' },
        { supplierId: 's3', totalCost: '$1,295,000', leadTime: '7 weeks', terms: 'Net-30' }
      ]
      updateState({ 
        currentStage: 'supplier-selection',
        alertCount: 0,
        projectData: { ...state.projectData, quotes: mockQuotes }
      })
      setSimulationProgress(6)
    }},
    { delay: 19000, action: () => {
      updateState({ currentStage: 'digital-contract' })
      setSimulationProgress(7)
    }},
    { delay: 21000, action: () => {
      updateState({ currentStage: 'funds-transfer' })
      setSimulationProgress(8)
    }},
    { delay: 23000, action: () => {
      updateState({ currentStage: 'production-delivery' })
      setSimulationProgress(9)
    }},
    { delay: 26000, action: () => {
      const mockOrders = [
        {
          id: 'PO-2024-001',
          supplier: 'Premium Hotel Solutions',
          items: 3,
          total: '$875,000',
          status: 'in-production',
          deliveryDate: '2024-11-15',
          progress: 45
        },
        {
          id: 'PO-2024-002',
          supplier: 'Global Hospitality Supplies',
          items: 2,
          total: '$290,000',
          status: 'in-transit',
          deliveryDate: '2024-11-20',
          trackingNumber: 'DHL-123-456-789'
        }
      ]
      updateState({ 
        orders: mockOrders,
        currentStage: 'shipment-tracking'
      })
      setSimulationProgress(10)
    }},
    { delay: 29000, action: () => {
      updateState({ 
        currentStage: 'defect-management',
        alertCount: 1
      })
      setSimulationProgress(11)
      setDemoRunning(false)
    }}
  ]

  const runSimulationFromStep = (startStep: number) => {
    // Clear any existing timeouts first
    clearAllTimeouts()
    
    if (manualMode) return // Don't auto-progress in manual mode
    
    const simulationSteps = getSimulationSteps()

    // Calculate delays based on current step
    let baseDelay = 0
    for (let i = 0; i < startStep; i++) {
      if (i > 0) {
        baseDelay = simulationSteps[i - 1].delay
      }
    }

    // Schedule remaining steps
    for (let i = startStep; i < simulationSteps.length; i++) {
      const step = simulationSteps[i]
      const adjustedDelay = step.delay - baseDelay
      
      const timeoutId = setTimeout(() => {
        if (!state.isSimulationPaused) {
          step.action()
        }
      }, adjustedDelay)
      
      simulationTimeouts.current.push(timeoutId)
      baseDelay = step.delay
    }
  }

  const handleRunDemo = () => {
    // Reset state
    setUploadedFiles([])
    setExtractedData(null)
    setSelectedSuppliers(new Set())
    setSimulationProgress(0)
    setDemoRunning(true)
    
    updateState({
      currentStage: 'demo-starting',
      projectActive: true,
      extractedItems: 0,
      suppliers: [],
      orders: [],
      alertCount: 0,
      isSimulationPaused: false,
      projectData: {
        id: 'DEMO-2024-001',
        name: 'Miami Beach Hotel Renovation',
        files: [],
        extractedData: null,
        keyElements: [],
        supplierMatches: [],
        samples: [],
        rfqs: [],
        quotes: [],
        selectedSuppliers: [],
        contracts: [],
        payments: [],
        production: [],
        shipments: [],
        defects: []
      },
      kpis: {
        onTimePercent: 94,
        budgetVariance: -2.3,
        defectRate: 1.8,
        avgResponseTime: '2.4h'
      }
    })

    // Start simulation from beginning
    runSimulationFromStep(0)
  }

  // Render different views based on currentView
  const renderMainContent = () => {
    switch (state.currentView) {
      case 'home':
        return <HomeView 
          onRunDemo={handleRunDemo}
          onFileUpload={handleFileUpload}
          uploadedFiles={uploadedFiles}
          extractedData={extractedData}
          isProcessing={isProcessing}
          onStartMatching={handleStartMatching}
          selectedSuppliers={selectedSuppliers}
          setSelectedSuppliers={setSelectedSuppliers}
          onSendRFQ={handleSendRFQ}
          onNextStep={handleNextStep}
          simulationProgress={simulationProgress}
          manualMode={manualMode}
          setManualMode={setManualMode}
        />
      case 'projects':
        return <ProjectsView />
      case 'orders':
        return <OrdersView />
      case 'suppliers':
        return <SuppliersView />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="app-container">
      <Sidebar currentView={state.currentView} onViewChange={handleViewChange} />
      <div className="main-content">
        <Header />
        <div className="content-grid">
          <div className="dashboard-panel">
            {renderMainContent()}
          </div>
          <div className="chat-panel">
            <ChatPanel onFileUpload={handleFileUpload} onRunDemo={handleRunDemo} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Home View Component
function HomeView({ onRunDemo, onFileUpload, uploadedFiles, extractedData, onStartMatching, selectedSuppliers, setSelectedSuppliers, onSendRFQ, onNextStep, simulationProgress, manualMode, setManualMode }: any) {
  const { state } = useAppState()
  
  return (
    <div className="professional-welcome-zone">
      {(state.currentStage === 'idle' || state.currentStage === 'demo-starting') && (
        <>
          <WelcomeHero />
          <div className="professional-upload-zone">
            <div className="upload-area" onClick={() => document.getElementById('file-upload')?.click()}>
              <div className="upload-icon-large">📁</div>
              <h2 className="upload-title">Drop Planning Files Here</h2>
              <p className="upload-subtitle">Floor plans, FF&E schedules, design specs</p>
              <div className="action-buttons-pro">
                <button onClick={(e) => { e.stopPropagation(); setManualMode(false); onRunDemo(); }} className="btn-primary-pro">
                  <span>🎬</span>
                  <span>Auto Demo</span>
                </button>
                <button onClick={(e) => { e.stopPropagation(); setManualMode(true); onRunDemo(); }} className="btn-secondary-pro">
                  <span>👆</span>
                  <span>Manual Demo</span>
                </button>
                <label className="btn-secondary-pro">
                  <span>📎</span>
                  <span>Choose Files</span>
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    style={{display: 'none'}}
                    onChange={(e) => e.target.files && onFileUpload(e.target.files)}
                  />
                </label>
              </div>
            </div>
          </div>
        </>
      )}

      {state.currentStage === 'extracting' && (
        <div className="professional-processing-zone">
          <UploadWorkflow currentStep="upload" />
          <div className="processing-status-card">
            <div className="extraction-progress">
              <div className="progress-spinner" />
              <div>
                <h2 className="processing-title">Extracting Requirements...</h2>
                <p className="processing-subtitle">Analyzing {uploadedFiles.length} file(s)</p>
              </div>
            </div>
            <div className="extraction-feed">
              <div className="feed-header">Processing Items</div>
              <div className="extraction-results">
                <div className="extraction-item complete">✓ Floor plans analyzed</div>
                <div className="extraction-item">⚡ Extracting furniture specifications...</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {state.currentStage === 'reviewing' && extractedData && (
        <div className="review-zone">
          <UploadWorkflow currentStep="review" />
          
          {/* Elegant Header Section */}
          <div className="extracted-header">
            <h2 className="extracted-title">Extracted Requirements</h2>
            <p className="extracted-subtitle">We've identified {extractedData.totalItems} categories • {extractedData.totalUnits} total units</p>
          </div>

          {/* Refined Requirements Grid */}
          <div className="elegant-requirements-grid">
            {extractedData.items.map((item: any, index: number) => {
              const icons = {
                'King Size Beds': '🛏️',
                'Work Desks': '💼',
                'Smart TVs': '📺',
                'Mini Fridges': '❄️',
                'Bathroom Fixtures': '🚿'
              };
              
              const colors = [
                'from-violet-500 to-purple-600',
                'from-blue-500 to-cyan-600',
                'from-emerald-500 to-teal-600',
                'from-amber-500 to-orange-600',
                'from-rose-500 to-pink-600'
              ];
              
              return (
                <div 
                  key={item.id} 
                  className="elegant-requirement-card"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Gradient Background */}
                  <div className={`requirement-gradient bg-gradient-to-br ${colors[index % colors.length]}`}>
                    <span className="requirement-icon-elegant">
                      {icons[item.name as keyof typeof icons] || '📦'}
                    </span>
                  </div>
                  
                  {/* Content Section */}
                  <div className="requirement-content">
                    <div className="requirement-header">
                      <h3 className="requirement-title">{item.name}</h3>
                      <div className="requirement-quantity-badge">
                        <span className="quantity-number">{item.quantity}</span>
                        <span className="quantity-label">units</span>
                      </div>
                    </div>
                    
                    <p className="requirement-description">{item.specs}</p>
                    
                    {/* Status Bar */}
                    <div className="requirement-status">
                      <div className="status-indicator">
                        <div className="status-dot"></div>
                        <span className="status-text">Ready for sourcing</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="requirement-overlay">
                    <button className="view-details-btn">
                      View Details
                      <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Action Section */}
          <div className="elegant-action-panel">
            <div className="action-info">
              <svg className="info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
              <span>All items validated and ready for supplier matching</span>
            </div>
            <button onClick={onStartMatching} className="elegant-primary-btn">
              <span>Find Qualified Suppliers</span>
              <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {state.currentStage === 'matching' && (
        <div className="matching-zone">
          <UploadWorkflow currentStep="process" />
          <div className="ai-matching-card">
            <div className="ai-brain-animation">
              <div className="brain-pulse" />
              <div className="brain-icon">🧠</div>
            </div>
            <h2 className="matching-title">AI Matching in Progress</h2>
            <p className="matching-subtitle">Finding the best suppliers for your requirements...</p>
            <div className="matching-progress-bar">
              <div className="progress-fill" />
            </div>
          </div>
        </div>
      )}

      {state.currentStage === 'matched' && state.suppliers.length > 0 && (
        <div className="elegant-suppliers-zone">
          {/* Header Section */}
          <div className="suppliers-header">
            <div>
              <h2 className="suppliers-title">Qualified Suppliers</h2>
              <p className="suppliers-subtitle">We've identified {state.suppliers.length} verified suppliers matching your requirements</p>
            </div>
            <div className="view-toggle">
              <button className="view-btn active">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                </svg>
                Grid
              </button>
              <button className="view-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="8" y1="6" x2="21" y2="6"/>
                  <line x1="8" y1="12" x2="21" y2="12"/>
                  <line x1="8" y1="18" x2="21" y2="18"/>
                  <line x1="3" y1="6" x2="3.01" y2="6"/>
                  <line x1="3" y1="12" x2="3.01" y2="12"/>
                  <line x1="3" y1="18" x2="3.01" y2="18"/>
                </svg>
                List
              </button>
            </div>
          </div>

          {/* Supplier Cards Grid */}
          <div className="elegant-suppliers-grid">
            {state.suppliers.map((supplier: any, index: number) => {
              const isSelected = selectedSuppliers.has(supplier.id);
              const gradients = [
                'from-blue-500 to-indigo-600',
                'from-purple-500 to-pink-600',
                'from-emerald-500 to-teal-600'
              ];
              
              return (
                <div 
                  key={supplier.id}
                  className={`elegant-supplier-card ${isSelected ? 'selected' : ''}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Selection Checkbox */}
                  <div className="supplier-selection">
                    <input
                      type="checkbox"
                      id={`supplier-${supplier.id}`}
                      checked={isSelected}
                      onChange={() => {
                        const newSelected = new Set(selectedSuppliers)
                        if (newSelected.has(supplier.id)) {
                          newSelected.delete(supplier.id)
                        } else {
                          newSelected.add(supplier.id)
                        }
                        setSelectedSuppliers(newSelected)
                      }}
                      className="supplier-checkbox"
                    />
                    <label htmlFor={`supplier-${supplier.id}`} className="checkbox-label">
                      <svg className="checkbox-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </label>
                  </div>

                  {/* Match Score Badge */}
                  <div className="match-indicator">
                    <div className="match-circle">
                      <svg className="progress-ring" width="60" height="60">
                        <circle className="progress-ring-bg" cx="30" cy="30" r="24"/>
                        <circle 
                          className="progress-ring-fill" 
                          cx="30" cy="30" r="24"
                          style={{
                            strokeDasharray: `${(supplier.matchScore / 100) * 150.8} 150.8`
                          }}
                        />
                      </svg>
                      <div className="match-percentage">{supplier.matchScore}%</div>
                    </div>
                    <span className="match-text">Match</span>
                  </div>

                  {/* Main Content */}
                  <div className="supplier-content">
                    {/* Avatar and Info */}
                    <div className="supplier-header">
                      <div className={`supplier-avatar bg-gradient-to-br ${gradients[index % gradients.length]}`}>
                        <span className="avatar-text">
                          {supplier.name.split(' ').map((w: string) => w[0]).join('')}
                        </span>
                      </div>
                      <div className="supplier-identity">
                        <h3 className="supplier-name">{supplier.name}</h3>
                        <div className="supplier-location">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                            <circle cx="12" cy="10" r="3"/>
                          </svg>
                          {supplier.location}
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="supplier-stats">
                      <div className="stat-item">
                        <div className="stat-icon gold">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                          </svg>
                        </div>
                        <div className="stat-value">{supplier.rating}</div>
                        <div className="stat-label">Rating</div>
                      </div>
                      <div className="stat-item">
                        <div className="stat-icon blue">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12 6 12 12 16 14"/>
                          </svg>
                        </div>
                        <div className="stat-value">{supplier.responseTime}</div>
                        <div className="stat-label">Response</div>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="supplier-specialties">
                      {supplier.specialties.map((spec: string, idx: number) => (
                        <span key={idx} className="specialty-badge">{spec}</span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="supplier-actions">
                      <button className="action-btn secondary">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                        View Profile
                      </button>
                      <button className="action-btn primary">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                          <polyline points="22,6 12,13 2,6"/>
                        </svg>
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="elegant-action-bar">
            <div className="selection-info">
              <div className="selection-count">
                <span className="count-number">{selectedSuppliers.size}</span>
                <span className="count-label">of {state.suppliers.length} selected</span>
              </div>
              {selectedSuppliers.size > 0 && (
                <button className="clear-btn" onClick={() => setSelectedSuppliers(new Set())}>
                  Clear selection
                </button>
              )}
            </div>
            
            <div className="action-buttons">
              <button className="btn-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Compare Selected
              </button>
              <button 
                onClick={onSendRFQ}
                className={`btn-primary ${selectedSuppliers.size === 0 ? 'disabled' : ''}`}
                disabled={selectedSuppliers.size === 0}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Send RFQ to {selectedSuppliers.size} Supplier{selectedSuppliers.size !== 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </div>
      )}

      {(state.currentStage === 'rfq-sent' || state.currentStage === 'quotes-received') && (
        <div className="quotes-zone">
          <h2 className="section-title">
            {state.currentStage === 'rfq-sent' ? '✅ RFQ Sent Successfully!' : '📬 Quotes Received'}
          </h2>
          {state.orders.length > 0 ? (
            <div className="quotes-grid">
              {state.orders.map((order: any) => (
                <div key={order.id} className="quote-card">
                  <div className="quote-header">
                    <h3 className="quote-id">{order.id}</h3>
                    <span className={`quote-status ${order.status}`}>{order.status}</span>
                  </div>
                  <div className="quote-supplier">{order.supplier}</div>
                  <div className="quote-details">
                    <div className="quote-stat">
                      <span className="stat-label">Items</span>
                      <span className="stat-value">{order.items}</span>
                    </div>
                    <div className="quote-stat">
                      <span className="stat-label">Total</span>
                      <span className="stat-value">{order.total}</span>
                    </div>
                    <div className="quote-stat">
                      <span className="stat-label">Delivery</span>
                      <span className="stat-value">{order.deliveryDate}</span>
                    </div>
                  </div>
                  <button className="quote-action-btn">Review Quote</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="waiting-quotes">
              <div className="progress-spinner" />
              <p>Waiting for supplier responses...</p>
            </div>
          )}
        </div>
      )}

      {/* Manual Mode Next Button */}
      {manualMode && state.currentStage !== 'idle' && state.currentStage !== 'demo-starting' && simulationProgress < 11 && (
        <div className="manual-controls">
          <button onClick={onNextStep} className="next-step-btn">
            <span>⏭️</span>
            <span>Next Step</span>
            <span className="step-counter">({simulationProgress + 1}/11)</span>
          </button>
        </div>
      )}

      {/* New Enhanced Workflow Stages */}
      {state.currentStage === 'upload-parsing' && <FileUploadStage />}
      {state.currentStage === 'key-elements' && <KeyElementsStage />}
      {state.currentStage === 'supplier-review' && <SupplierReviewStage />}
      {state.currentStage === 'supplier-comparison' && <SupplierComparisonStage />}
      {state.currentStage === 'sample-requests' && <SampleRequestsStage />}
      {state.currentStage === 'rfq-bidding' && <RFQBiddingStage />}
      {state.currentStage === 'supplier-selection' && <SupplierSelectionStage />}
      {state.currentStage === 'digital-contract' && <DigitalContractStage />}
      {state.currentStage === 'funds-transfer' && <FundsTransferStage />}
      {state.currentStage === 'production-delivery' && <ProductionDeliveryStage />}
      {state.currentStage === 'shipment-tracking' && <ShipmentTrackingStage />}
      {state.currentStage === 'defect-management' && <DefectManagementStage />}

      {state.currentStage === 'production-delivery' && (
        <div className="stage-container">
          <div className="stage-header">
            <div>
              <h2 className="stage-title">Production & Delivery Status</h2>
              <p className="stage-subtitle">Real-time factory progress and delivery tracking</p>
            </div>
            <div className="stage-actions">
              <Button variant="ghost" size="sm" icon="🔄">Refresh</Button>
              <Button variant="secondary" size="sm" icon="📊">View Report</Button>
            </div>
          </div>
          
          <div className="grid-auto">
            {state.orders.map((order: any) => (
              <Card key={order.id} variant="default" interactive>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{order.supplier}</h3>
                    <StatusBadge status={order.status === 'in-production' ? 'in-progress' : 'pending'} />
                  </div>
                </CardHeader>
                <CardContent>
                  <ProgressBar 
                    value={order.progress || 45}
                    label="Production Progress"
                    variant={order.progress > 80 ? 'success' : order.progress > 40 ? 'default' : 'warning'}
                    animated={order.status === 'in-production'}
                  />
                  
                  <div className="grid-2 mt-4">
                    <div className="detail">
                      <span className="text-gray-600 text-sm">Items</span>
                      <span className="font-semibold">{order.items}</span>
                    </div>
                    <div className="detail">
                      <span className="text-gray-600 text-sm">ETA</span>
                      <span className="font-semibold">{order.deliveryDate}</span>
                    </div>
                    <div className="detail">
                      <span className="text-gray-600 text-sm">Value</span>
                      <span className="font-semibold">{order.total}</span>
                    </div>
                    <div className="detail">
                      <span className="text-gray-600 text-sm">Order ID</span>
                      <span className="font-mono text-sm">{order.id}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {state.currentStage === 'shipment-tracking' && (
        <div className="tracking-zone">
          <h2 className="section-title">Shipment Tracking</h2>
          <div className="tracking-map">
            <div className="map-placeholder">
              <div className="map-icon">🗺️</div>
              <p>Live shipment tracking map</p>
            </div>
          </div>
          <div className="tracking-timeline">
            {state.orders.map((order: any) => (
              <div key={order.id} className="tracking-card">
                <div className="tracking-header">
                  <h3>{order.id}</h3>
                  <span className="tracking-number">{order.trackingNumber || 'DHL-123-456-789'}</span>
                </div>
                <div className="tracking-steps">
                  <div className="step completed">
                    <div className="step-icon">✓</div>
                    <div className="step-text">Picked up</div>
                  </div>
                  <div className="step active">
                    <div className="step-icon">🚢</div>
                    <div className="step-text">In Transit</div>
                  </div>
                  <div className="step">
                    <div className="step-icon">🏭</div>
                    <div className="step-text">Customs</div>
                  </div>
                  <div className="step">
                    <div className="step-icon">🚚</div>
                    <div className="step-text">Delivered</div>
                  </div>
                </div>
                <div className="eta">ETA: {order.deliveryDate}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {state.currentStage === 'defect-management' && (
        <div className="defects-zone">
          <h2 className="section-title">Defect Management</h2>
          <div className="barcode-scanner">
            <div className="scanner-area">
              <div className="scanner-icon">📷</div>
              <h3>Scan Item Barcode</h3>
              <p>Point camera at box, pallet, or item label</p>
              <button className="scan-btn">Activate Scanner</button>
            </div>
          </div>
          <div className="defects-summary">
            <div className="defect-stat">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <div className="stat-value">{state.kpis.defectRate}%</div>
                <div className="stat-label">Defect Rate</div>
              </div>
            </div>
            <div className="defect-stat">
              <div className="stat-icon">⏱️</div>
              <div className="stat-info">
                <div className="stat-value">{state.kpis.avgResponseTime}</div>
                <div className="stat-label">Avg Resolution</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Projects View - Enhanced Portfolio
function ProjectsView() {
  const { state } = useAppState()
  
  const portfolioProjects = [
    {
      id: 'MIA-001',
      name: 'Miami Beach Hilton Renovation',
      stage: 'Production & Delivery',
      rooms: 150,
      progress: 41,
      budget: '$1.2M',
      budgetVariance: -2.3,
      onTime: true,
      deliveryDate: '2024-11-15',
      icon: '🏨'
    },
    {
      id: 'LAX-002', 
      name: 'LA Resort Expansion',
      stage: 'Supplier Review',
      rooms: 75,
      progress: 15,
      budget: '$850K',
      budgetVariance: 0,
      onTime: true,
      deliveryDate: '2024-12-01',
      icon: '🏖️'
    },
    {
      id: 'TLV-003',
      name: 'Tel Aviv Tower Hotel',
      stage: 'Shipment Tracking', 
      rooms: 200,
      progress: 85,
      budget: '$1.8M',
      budgetVariance: 1.2,
      onTime: false,
      deliveryDate: '2024-10-30',
      icon: '🏗️'
    }
  ]

  return (
    <div className="portfolio-zone">
      <div className="portfolio-header">
        <h2 className="section-title">Portfolio Dashboard</h2>
        <div className="portfolio-kpis">
          <div className="kpi-card">
            <div className="kpi-value">{state.kpis.onTimePercent}%</div>
            <div className="kpi-label">On-Time Delivery</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value">${Math.abs(state.kpis.budgetVariance)}%</div>
            <div className="kpi-label">Under Budget</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value">{state.kpis.defectRate}%</div>
            <div className="kpi-label">Defect Rate</div>
          </div>
        </div>
      </div>
      
      <div className="projects-grid enhanced">
        {portfolioProjects.map((project) => (
          <div key={project.id} className="project-card enhanced">
            <div className="project-header">
              <div className="project-icon">{project.icon}</div>
              <div className="project-status">
                <span className="project-id">{project.id}</span>
                <span className={`project-stage ${project.stage.toLowerCase().replace(/\s+/g, '-')}`}>
                  {project.stage}
                </span>
              </div>
              <div className={`timing-indicator ${project.onTime ? 'on-time' : 'delayed'}`}>
                {project.onTime ? '✓' : '⚠️'}
              </div>
            </div>
            
            <div className="project-info">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-details">{project.rooms} rooms • {project.deliveryDate}</p>
            </div>
            
            <div className="project-metrics">
              <div className="metric">
                <span className="metric-label">Progress</span>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }} />
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
              </div>
              
              <div className="metric">
                <span className="metric-label">Budget</span>
                <div className="budget-container">
                  <span className="budget-value">{project.budget}</span>
                  <span className={`budget-variance ${project.budgetVariance >= 0 ? 'positive' : 'negative'}`}>
                    {project.budgetVariance > 0 ? '+' : ''}{project.budgetVariance}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="portfolio-alerts">
        <h3>Cross-Project Insights</h3>
        <div className="alerts-list">
          <div className="alert warning">
            <span className="alert-icon">⚠️</span>
            <span className="alert-text">Tel Aviv project 3 days behind schedule due to customs delay</span>
          </div>
          <div className="alert success">
            <span className="alert-icon">✅</span>
            <span className="alert-text">Miami project 2.3% under budget with faster delivery</span>
          </div>
          <div className="alert info">
            <span className="alert-icon">ℹ️</span>
            <span className="alert-text">LA project ready for RFQ phase - 3 suppliers pre-qualified</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Orders View
function OrdersView() {
  const { state } = useAppState()
  
  return (
    <div className="orders-zone">
      <h2 className="section-title">Purchase Orders</h2>
      {state.orders.length > 0 ? (
        <div className="orders-list">
          {state.orders.map((order: any) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-id">{order.id}</div>
                <span className={`order-status ${order.status}`}>{order.status}</span>
              </div>
              <div className="order-supplier">{order.supplier}</div>
              <div className="order-details">
                <span className="order-items">{order.items} items</span>
                <span className="order-total">{order.total}</span>
                <span className="order-delivery">Delivery: {order.deliveryDate}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p className="empty-text">No orders yet</p>
        </div>
      )}
    </div>
  )
}

// Suppliers View
function SuppliersView() {
  const { state } = useAppState()
  
  return (
    <div className="suppliers-zone">
      <h2 className="section-title">Supplier Network</h2>
      {state.suppliers.length > 0 ? (
        <div className="suppliers-list">
          {state.suppliers.map((supplier: any) => (
            <div key={supplier.id} className="supplier-row">
              <div className="supplier-logo">
                <div className="logo-placeholder-small">
                  {supplier.name.split(' ').map((w: string) => w[0]).join('')}
                </div>
              </div>
              <div className="supplier-info">
                <h3 className="supplier-name">{supplier.name}</h3>
                <p className="supplier-location">{supplier.location}</p>
              </div>
              <div className="supplier-stats">
                <div className="stat">
                  <span className="stat-icon">⭐</span>
                  <span className="stat-value">{supplier.rating}</span>
                </div>
                <div className="stat">
                  <span className="stat-icon">⏱️</span>
                  <span className="stat-value">{supplier.responseTime}</span>
                </div>
              </div>
              <button className="contact-btn">Contact</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🏭</div>
          <p className="empty-text">No suppliers matched yet</p>
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  )
}

export default App