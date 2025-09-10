import { useState, useEffect } from 'react'
import './App.css'

interface Message {
  id: string
  sender: 'ai' | 'user'
  text: string
  actions?: Action[]
}

interface Action {
  text: string
  action: string
  primary?: boolean
}

interface Notification {
  id: string
  type: 'normal' | 'urgent'
  title: string
  message: string
  timestamp: Date
  read: boolean
}

interface AppState {
  activeRole: 'buyer' | 'supplier'
  showSupplierWorkflow: boolean
  currentStage: string
  isLoading: boolean
  workflowStep?: number
  totalSteps?: number
  notifications: Notification[]
  alertCount: number
  showNotificationCenter: boolean
}

function App() {
  const [appState, setAppState] = useState<AppState>({
    activeRole: 'buyer',
    showSupplierWorkflow: false,
    currentStage: '',
    isLoading: false,
    notifications: [],
    alertCount: 0,
    showNotificationCenter: false
  })

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Welcome to SupplyX AI Demo! I can help you understand our procurement automation platform. What would you like to explore?',
      actions: [
        { text: 'Upload Documents & Extract Data', action: 'startUpload', primary: true },
        { text: 'Run Full Professional Demo', action: 'runDemo' },
        { text: 'See how it works', action: 'describeProject' }
      ]
    }
  ])
  
  const [inputValue, setInputValue] = useState('')
  const [currentView, setCurrentView] = useState<'chat' | 'dashboard'>('chat')
  const [dashboardContent, setDashboardContent] = useState<React.ReactNode>(null)

  const addMessage = (sender: 'ai' | 'user', text: string, actions?: Action[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender,
      text,
      actions
    }
    setMessages(prev => [...prev, newMessage])
  }

  const addTypingMessage = () => {
    const typingMessage: Message = {
      id: 'typing-' + Date.now(),
      sender: 'ai',
      text: ''
    }
    setMessages(prev => [...prev, typingMessage])
    return typingMessage.id
  }

  const removeMessage = (messageId: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId))
  }

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false
    }
    
    setAppState(prev => ({
      ...prev,
      notifications: [newNotification, ...prev.notifications],
      alertCount: prev.alertCount + 1
    }))

    if (notification.type === 'urgent') {
      setAppState(prev => ({ ...prev, showNotificationCenter: true }))
    }
  }

  const markNotificationAsRead = (notificationId: string) => {
    setAppState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      ),
      alertCount: Math.max(0, prev.alertCount - 1)
    }))
  }

  const clearAllNotifications = () => {
    setAppState(prev => ({
      ...prev,
      notifications: [],
      alertCount: 0
    }))
  }

  const toggleNotificationCenter = () => {
    setAppState(prev => ({ ...prev, showNotificationCenter: !prev.showNotificationCenter }))
  }

  const handleAction = (action: string, buttonText: string) => {
    addMessage('user', buttonText)
    
    const typingId = addTypingMessage()
    
    setTimeout(() => {
      removeMessage(typingId)
      
      switch(action) {
        case 'startUpload':
          simulateUploadWorkflow()
          break
        case 'runDemo':
          runFullDemo()
          break
        case 'describeProject':
          addMessage('ai', 'Tell me about your project - location, number of rooms, budget, and timeline.')
          break
        case 'findSuppliers':
          simulateSupplierMatching()
          break
        case 'approveSuppliers':
          simulateOrderCreation()
          break
        case 'trackOrders':
          simulateOrderTracking()
          break
        case 'reviewRFQ':
        case 'allRFQs':
        case 'checkCapacity':
          addMessage('ai', `I understand you want to: "${buttonText}". This feature is available in the full platform.`)
          break
        default:
          addMessage('ai', `I understand you want to: "${buttonText}". Let me help you with that.`)
      }
    }, 1000)
  }

  const switchRole = () => {
    setAppState(prev => ({
      ...prev,
      activeRole: prev.activeRole === 'buyer' ? 'supplier' : 'buyer'
    }))
  }

  const sendMessage = () => {
    if (!inputValue.trim()) return
    
    addMessage('user', inputValue)
    setInputValue('')
    
    const typingId = addTypingMessage()
    
    setTimeout(() => {
      removeMessage(typingId)
      
      if (inputValue.toLowerCase().includes('upload') || inputValue.toLowerCase().includes('document')) {
        simulateUploadWorkflow()
      } else if (inputValue.toLowerCase().includes('supplier') || inputValue.toLowerCase().includes('match')) {
        simulateSupplierMatching()
      } else {
        addMessage('ai', 'I can help you with uploading documents, finding suppliers, or tracking orders. What would you like to do?', [
          { text: 'Upload Documents', action: 'startUpload', primary: true },
          { text: 'Find Suppliers', action: 'findSuppliers' },
          { text: 'Track Orders', action: 'trackOrders' }
        ])
      }
    }, 1500)
  }

  const runFullDemo = () => {
    setAppState(prev => ({ 
      ...prev, 
      currentStage: 'Professional Workflow',
      workflowStep: 1,
      totalSteps: 6
    }))
    
    addMessage('ai', 'Starting professional procurement workflow demonstration...')
    setTimeout(() => {
      startProfessionalWorkflow()
    }, 1000)
  }

  const startProfessionalWorkflow = () => {
    setAppState(prev => ({ 
      ...prev, 
      currentStage: 'Step 1: Document Upload',
      workflowStep: 1
    }))
    
    setCurrentView('dashboard')
    setDashboardContent(
      <div className="professional-workflow-container">
        <div className="workflow-header">
          <div className="workflow-progress">
            <div className="progress-steps">
              <div className="step-item active completed" data-step="1">
                <div className="step-number">1</div>
                <div className="step-label">Upload</div>
              </div>
            </div>
          </div>
        </div>
        <div className="step-content-container">
          <div className="upload-area" onClick={() => simulateUploadWorkflow()}>
            <h3>Click to upload documents</h3>
            <p>Supported: PDF, Excel, CAD files</p>
          </div>
        </div>
      </div>
    )
  }

  const simulateUploadWorkflow = () => {
    setAppState(prev => ({ 
      ...prev, 
      currentStage: 'Document Processing',
      isLoading: true
    }))
    
    addMessage('ai', 'Starting document upload and processing...')
    
    setTimeout(() => {
      addMessage('ai', 'Documents uploaded successfully! AI is now extracting furniture and fixture requirements...', [
        { text: 'View Extracted Data', action: 'viewExtracted', primary: true },
        { text: 'Find Matching Suppliers', action: 'findSuppliers' }
      ])
      
      setAppState(prev => ({ 
        ...prev, 
        isLoading: false,
        currentStage: 'Data Extracted'
      }))
      
      addNotification({
        type: 'normal',
        title: 'Extraction Complete',
        message: '247 items extracted from 3 documents'
      })
    }, 3000)
  }

  const simulateSupplierMatching = () => {
    setAppState(prev => ({ 
      ...prev, 
      currentStage: 'Finding Suppliers',
      isLoading: true
    }))
    
    addMessage('ai', 'AI is matching your requirements with our verified supplier network...')
    
    setTimeout(() => {
      addMessage('ai', 'Found 12 matching suppliers! Top matches have 95%+ capability match.', [
        { text: 'Review Suppliers', action: 'reviewSuppliers', primary: true },
        { text: 'Approve & Send RFQs', action: 'approveSuppliers' }
      ])
      
      setAppState(prev => ({ 
        ...prev, 
        isLoading: false,
        currentStage: 'Suppliers Matched'
      }))
      
      addNotification({
        type: 'urgent',
        title: 'Supplier Matches Ready',
        message: '12 suppliers matched with high confidence'
      })
    }, 2500)
  }

  const simulateOrderCreation = () => {
    setAppState(prev => ({ 
      ...prev, 
      currentStage: 'Creating Orders',
      isLoading: true
    }))
    
    addMessage('ai', 'Sending RFQs to selected suppliers and negotiating best prices...')
    
    setTimeout(() => {
      addMessage('ai', 'Orders created! 3 suppliers have already responded with quotes.', [
        { text: 'Review Quotes', action: 'reviewQuotes', primary: true },
        { text: 'Track Orders', action: 'trackOrders' }
      ])
      
      setAppState(prev => ({ 
        ...prev, 
        isLoading: false,
        currentStage: 'Orders Created'
      }))
      
      addNotification({
        type: 'urgent',
        title: 'New Quotes Received',
        message: '3 suppliers responded with competitive quotes'
      })
    }, 2000)
  }

  const simulateOrderTracking = () => {
    setAppState(prev => ({ 
      ...prev, 
      currentStage: 'Order Tracking',
      isLoading: false
    }))
    
    addMessage('ai', 'Your orders are being tracked in real-time. 2 shipments are in transit, 1 delivered.', [
      { text: 'View Shipment Details', action: 'viewShipments', primary: true },
      { text: 'Download Reports', action: 'downloadReports' }
    ])
    
    setTimeout(() => {
      addNotification({
        type: 'normal',
        title: 'Shipment Update',
        message: 'Order #12345 has arrived at the warehouse'
      })
    }, 3000)
  }

  useEffect(() => {
    if (appState.activeRole === 'supplier') {
      setTimeout(() => {
        addMessage('ai', 'Welcome back! You have 3 new RFQs worth $8.2M. The Hilton Miami Beach RFQ matches 96% of your capabilities.', [
          { text: 'Review Hilton RFQ', action: 'reviewRFQ', primary: true },
          { text: 'See all RFQs', action: 'allRFQs' },
          { text: 'Check production capacity', action: 'checkCapacity' }
        ])
      }, 500)
    }
  }, [appState.activeRole])

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">SupplyX AI</span>
            <span className="demo-badge">DEMO</span>
          </div>
        </div>
        
        <div className="header-center">
          {appState.currentStage && (
            <div className="status-indicator">
              <div className="status-dot"></div>
              <span className="status-text">{appState.currentStage}</span>
              {appState.workflowStep && (
                <span className="status-progress">
                  Step {appState.workflowStep} of {appState.totalSteps || 6}
                </span>
              )}
            </div>
          )}
        </div>
        
        <div className="header-right">
          <div className="role-switcher">
            <button 
              className={`role-btn ${appState.activeRole === 'buyer' ? 'active' : ''}`}
              onClick={() => setAppState(prev => ({ ...prev, activeRole: 'buyer' }))}
            >
              <span className="role-icon">🏢</span>
              Buyer Mode
            </button>
            <button 
              className={`role-btn ${appState.activeRole === 'supplier' ? 'active' : ''}`}
              onClick={() => setAppState(prev => ({ ...prev, activeRole: 'supplier' }))}
            >
              <span className="role-icon">🏭</span>
              Supplier Mode
            </button>
          </div>
          
          <div className="notification-container">
            <button className="notification-btn" onClick={toggleNotificationCenter}>
              <span className="notification-icon">🔔</span>
              {appState.alertCount > 0 && (
                <span className="notification-badge">{appState.alertCount}</span>
              )}
            </button>
            
            {appState.showNotificationCenter && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h3>Notifications</h3>
                  <button onClick={clearAllNotifications}>Clear all</button>
                </div>
                <div className="notification-list">
                  {appState.notifications.length === 0 ? (
                    <div className="no-notifications">No new notifications</div>
                  ) : (
                    appState.notifications.map(notif => (
                      <div 
                        key={notif.id} 
                        className={`notification-item ${notif.read ? 'read' : 'unread'} ${notif.type}`}
                        onClick={() => markNotificationAsRead(notif.id)}
                      >
                        <div className="notification-content">
                          <h4>{notif.title}</h4>
                          <p>{notif.message}</p>
                          <span className="notification-time">
                            {new Date(notif.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="view-tabs">
          <button 
            className={`tab-btn ${currentView === 'chat' ? 'active' : ''}`}
            onClick={() => setCurrentView('chat')}
          >
            <span className="tab-icon">💬</span>
            AI Assistant
          </button>
          <button 
            className={`tab-btn ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            <span className="tab-icon">📊</span>
            Dashboard
          </button>
        </div>

        {currentView === 'chat' ? (
          <div className="chat-container">
            <div className="messages-container">
              {messages.map(message => (
                <div key={message.id} className={`message ${message.sender}`}>
                  <div className="message-avatar">
                    {message.sender === 'ai' ? '🤖' : '👤'}
                  </div>
                  <div className="message-content">
                    {message.text === '' ? (
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    ) : (
                      <>
                        <div className="message-text">{message.text}</div>
                        {message.actions && (
                          <div className="message-actions">
                            {message.actions.map((action, idx) => (
                              <button
                                key={idx}
                                className={`action-btn ${action.primary ? 'primary' : 'secondary'}`}
                                onClick={() => handleAction(action.action, action.text)}
                              >
                                {action.text}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="chat-input-container">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={`Ask about ${appState.activeRole === 'buyer' ? 'procurement automation' : 'RFQ management'}...`}
                className="chat-input"
              />
              <button onClick={sendMessage} className="send-btn">
                Send
              </button>
            </div>
          </div>
        ) : (
          <div className="dashboard-container">
            {dashboardContent || (
              <div className="empty-dashboard">
                <h2>Welcome to SupplyX Dashboard</h2>
                <p>Start by uploading documents or running the demo to see the dashboard in action.</p>
                <button 
                  className="btn-primary"
                  onClick={() => {
                    setCurrentView('chat')
                    handleAction('runDemo', 'Run Full Demo')
                  }}
                >
                  Start Demo
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {appState.isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <div className="loading-text">Processing...</div>
        </div>
      )}
    </div>
  )
}

export default App