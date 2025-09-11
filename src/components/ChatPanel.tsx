import { useState, useEffect, useRef } from 'react'
import { useAppState } from '../context/AppStateContext'
import useTextSelection from '../hooks/useTextSelection'

interface Message {
  id: string
  sender: 'ai' | 'user'
  text: string
  actions?: Action[]
  timestamp?: Date
  type?: 'text' | 'system' | 'success' | 'warning' | 'error'
}

interface Action {
  text: string
  action: string
  primary?: boolean
  icon?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'success' | 'warning'
}

interface ChatPanelProps {
  onFileUpload?: (files: FileList) => void
  onRunDemo?: () => void
}

export default function ChatPanel({ onFileUpload, onRunDemo }: ChatPanelProps = {}) {
  const { state, updateState } = useAppState()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { selectedText, highlightedTexts, clearSelection } = useTextSelection()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Welcome! I'm your AI procurement assistant. Let's create a new project for your hotel renovation.",
      timestamp: new Date(),
      actions: [
        { text: 'Upload planning files', action: 'startUpload', primary: true, icon: '📁' },
        { text: 'Describe your project', action: 'describeProject', icon: '💬' },
        { text: 'See demo', action: 'runDemo', icon: '🎬' }
      ]
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showQuickActions, setShowQuickActions] = useState(true)
  const [showHighlightPrompt, setShowHighlightPrompt] = useState(false)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Handle text selection and show prompt
  useEffect(() => {
    if (selectedText && selectedText.text.length > 10) {
      setShowHighlightPrompt(true)
      setTimeout(() => setShowHighlightPrompt(false), 5000)
    }
  }, [selectedText])

  // Auto-inject highlighted text into chat
  const handleHighlightChat = () => {
    if (!selectedText) return
    
    const highlightMessage: Message = {
      id: `highlight-${Date.now()}`,
      sender: 'user',
      text: `I'd like to discuss this: "${selectedText.text}" (from ${selectedText.source})`,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, highlightMessage])
    setShowHighlightPrompt(false)
    clearSelection()
    setIsTyping(true)
    
    setTimeout(() => {
      const aiResponse: Message = {
        id: `ai-highlight-${Date.now()}`,
        sender: 'ai',
        text: `I see you've highlighted text from ${selectedText.source}. Let me help you with that.\n\nThe text mentions: "${selectedText.text.substring(0, 100)}${selectedText.text.length > 100 ? '...' : ''}"\n\nWhat specific aspect would you like to explore?`,
        actions: [
          { text: 'Get Details', action: 'getDetails', icon: '🔍' },
          { text: 'Find Similar', action: 'findSimilar', icon: '🔄' },
          { text: 'Take Action', action: 'takeAction', primary: true, icon: '⚡' }
        ],
        timestamp: new Date(),
        type: 'text'
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)
  }

  // Stage-specific helper messages with actions - EXACT from SUPPLYxProcess.md
  const getStageMessage = (stage: string): { text: string; actions?: Action[] } => {
    switch (stage) {
      case 'upload-parsing':
        return {
          text: "I found 3,200 items across 12 categories. Want a summary by zone or category?",
          actions: [
            { text: 'By Zone', action: 'filterByZone', icon: '🏢' },
            { text: 'By Category', action: 'filterByCategory', icon: '📦' },
            { text: 'View All', action: 'viewAll', primary: true, icon: '👁️' }
          ]
        }
      
      case 'key-elements':
        return {
          text: "Two humidity risks flagged for wood veneer in Bathrooms. Swap to moisture-resistant options?",
          actions: [
            { text: 'View Alternates', action: 'viewAlternates', icon: '🔄' },
            { text: 'Apply Fixes', action: 'applyFixes', primary: true, icon: '✓' },
            { text: 'Ignore', action: 'ignoreFixes', icon: '⏭️' }
          ]
        }
        
      case 'supplier-review':
        return {
          text: "I matched 6 suppliers for Lobby Lighting (Zone A). Filter by lead ≤ 4 weeks?",
          actions: [
            { text: 'Apply Filter', action: 'applyFilter', icon: '⏱️' },
            { text: 'Show Brochures', action: 'showBrochures', icon: '📋' },
            { text: 'Compare Top 3', action: 'compareTop3', primary: true, icon: '⚖️' }
          ]
        }
      
      case 'supplier-comparison':
        return {
          text: "Supplier A is 11% cheaper; Supplier B is 3 weeks faster. Generate summary PDF?",
          actions: [
            { text: 'Export PDF', action: 'exportPDF', icon: '📄' },
            { text: 'Select Suppliers', action: 'selectSuppliers', primary: true, icon: '✓' },
            { text: 'Request Samples', action: 'requestSamples', icon: '📦' }
          ]
        }
      
      case 'sample-requests':
        return {
          text: "Request samples from the top 2?",
          actions: [
            { text: 'Request All', action: 'requestAll', primary: true, icon: '📦' },
            { text: 'Skip Samples', action: 'skipSamples', icon: '⏭️' },
            { text: 'Select Specific', action: 'selectSpecific', icon: '🎯' }
          ]
        }
      
      case 'rfq-bidding':
        return {
          text: "Ready to send RFQ to 5 suppliers with quantities from BOM?",
          actions: [
            { text: 'Send Now', action: 'sendNow', primary: true, icon: '📨' },
            { text: 'Customize Terms', action: 'customizeTerms', icon: '⚙️' },
            { text: 'Add Attachments', action: 'addAttachments', icon: '📎' }
          ]
        }
      
      case 'supplier-selection':
        return {
          text: "3 quotes received. Want best total landed cost or earliest delivery?",
          actions: [
            { text: 'Optimize Cost', action: 'optimizeCost', icon: '💰' },
            { text: 'Optimize Speed', action: 'optimizeSpeed', icon: '⚡' },
            { text: 'Manual Select', action: 'manualSelect', icon: '🎯' }
          ]
        }
      
      case 'digital-contract':
        return {
          text: "Generating DocuSign envelopes for selected suppliers.",
          actions: [
            { text: 'Send for Signature', action: 'sendForSignature', primary: true, icon: '✍️' },
            { text: 'Review First', action: 'reviewFirst', icon: '📋' },
            { text: 'Edit Terms', action: 'editTerms', icon: '✏️' }
          ]
        }
      
      case 'funds-transfer':
        return {
          text: "All contracts signed. Collect 30% deposit now?",
          actions: [
            { text: 'Via Escrow', action: 'viaEscrow', primary: true, icon: '🏦' },
            { text: 'Direct Payment', action: 'directPayment', icon: '💳' },
            { text: 'Payment Schedule', action: 'paymentSchedule', icon: '📅' }
          ]
        }
      
      case 'production-delivery':
        return {
          text: "Factory A at 45% completion. Any issues to flag for QA?",
          actions: [
            { text: 'Request Photos', action: 'requestPhotos', icon: '📸' },
            { text: 'Schedule QA', action: 'scheduleQA', icon: '🔍' },
            { text: 'Continue', action: 'continue', primary: true, icon: '→' }
          ]
        }
      
      case 'shipment-tracking':
        return {
          text: "Tracking created: DHL 123-456-789. Show on map?",
          actions: [
            { text: 'View Map', action: 'viewMap', primary: true, icon: '🗺️' },
            { text: 'Set Alerts', action: 'setAlerts', icon: '🔔' },
            { text: 'Download Docs', action: 'downloadDocs', icon: '📄' }
          ]
        }
      
      case 'defect-management':
        return {
          text: "Scan a barcode to open the exact item.",
          actions: [
            { text: 'Activate Scanner', action: 'activateScanner', primary: true, icon: '📷' },
            { text: 'Manual Entry', action: 'manualEntry', icon: '✏️' },
            { text: 'View All Defects', action: 'viewAllDefects', icon: '📋' }
          ]
        }
        
      default:
        return { 
          text: "How can I help with your procurement today?",
          actions: [
            { text: 'Start New Project', action: 'startProject', primary: true, icon: '🚀' },
            { text: 'View Portfolio', action: 'viewPortfolio', icon: '📊' },
            { text: 'Check Status', action: 'checkStatus', icon: '🔍' }
          ]
        }
    }
  }

  // Auto-add stage messages when stage changes - Always sync with dashboard
  useEffect(() => {
    if (state.currentStage !== 'idle') {
      const stageData = getStageMessage(state.currentStage)
      const stageMessage: Message = {
        id: `stage-${Date.now()}-${state.currentStage}`,
        sender: 'ai',
        text: stageData.text,
        actions: stageData.actions,
        timestamp: new Date(),
        type: 'text'
      }
      
      setMessages(prev => {
        // Always add new stage message to ensure sync
        const lastMessage = prev[prev.length - 1]
        
        // If it's the same stage message, replace it to avoid duplicates
        if (lastMessage && lastMessage.text === stageData.text && lastMessage.sender === 'ai') {
          return prev.slice(0, -1).concat(stageMessage)
        }
        
        // Otherwise add the new message
        return [...prev, stageMessage]
      })
    }
  }, [state.currentStage])

  // Sync chat with any state changes (suppliers, orders, alerts, etc.)
  useEffect(() => {
    // Add contextual messages based on state changes
    if (state.suppliers.length > 0 && state.currentStage === 'supplier-comparison') {
      const supplierMessage: Message = {
        id: `suppliers-${Date.now()}`,
        sender: 'ai',
        text: `Found ${state.suppliers.length} qualified suppliers. I can help you compare them by price, lead time, or quality rating.`,
        actions: [
          { text: 'Compare Prices', action: 'comparePrices', icon: '💰' },
          { text: 'Compare Lead Times', action: 'compareLeadTimes', icon: '⏱️' },
          { text: 'View Ratings', action: 'viewRatings', icon: '⭐' }
        ],
        timestamp: new Date(),
        type: 'text'
      }
      
      setMessages(prev => {
        const hasSupplierMessage = prev.some(m => m.id.startsWith('suppliers-'))
        if (!hasSupplierMessage) {
          return [...prev, supplierMessage]
        }
        return prev
      })
    }

    if (state.orders.length > 0 && state.currentStage === 'shipment-tracking') {
      const ordersMessage: Message = {
        id: `orders-${Date.now()}`,
        sender: 'ai',
        text: `Tracking ${state.orders.length} purchase orders. All shipments are in transit with live tracking available.`,
        actions: [
          { text: 'View Tracking', action: 'viewTracking', primary: true, icon: '📍' },
          { text: 'Set Alerts', action: 'setAlerts', icon: '🔔' }
        ],
        timestamp: new Date(),
        type: 'success'
      }
      
      setMessages(prev => {
        const hasOrderMessage = prev.some(m => m.id.startsWith('orders-'))
        if (!hasOrderMessage) {
          return [...prev, ordersMessage]
        }
        return prev
      })
    }

    if (state.alertCount > 0) {
      const alertMessage: Message = {
        id: `alerts-${Date.now()}`,
        sender: 'ai',
        text: `⚠️ ${state.alertCount} alert${state.alertCount > 1 ? 's' : ''} require${state.alertCount === 1 ? 's' : ''} attention. Would you like to review them?`,
        actions: [
          { text: 'View Alerts', action: 'viewAlerts', primary: true, icon: '👁️' },
          { text: 'Dismiss', action: 'dismissAlerts', icon: '✖️' }
        ],
        timestamp: new Date(),
        type: 'warning'
      }
      
      setMessages(prev => {
        const hasRecentAlert = prev.some(m => 
          m.id.startsWith('alerts-') && 
          Date.now() - (m.timestamp?.getTime() || 0) < 10000 // Within 10 seconds
        )
        if (!hasRecentAlert) {
          return [...prev, alertMessage]
        }
        return prev
      })
    }
  }, [state.suppliers, state.orders, state.alertCount, state.currentStage])

  const handleActionClick = (action: string, buttonText: string) => {
    // Add user's action as a message
    const actionMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: buttonText,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, actionMessage])

    // Simulate AI response after a short delay
    setIsTyping(true)
    
    setTimeout(() => {
      let response: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '',
        timestamp: new Date(),
        type: 'text'
      }

      // Handle specific actions and update state
      switch (action) {
        case 'startUpload':
        case 'startProject':
          // Trigger the file input click
          setTimeout(() => {
            const fileInput = document.getElementById('chat-file-upload') as HTMLInputElement
            if (fileInput) {
              fileInput.click()
              response.text = "Opening file selector..."
            } else {
              // Fallback - update stage and show upload area
              updateState({ currentStage: 'upload-parsing' })
              response.text = "Perfect! You can now drag and drop your files or click the 📎 button below to browse."
            }
          }, 100)
          response.type = 'success'
          break
          
        case 'filterByZone':
          response.text = "Here's the breakdown by zone:\n\n🏢 Zone A (Lobby): 450 items\n🛏️ Zone B (Rooms): 1,800 items\n🍽️ Zone C (Restaurant): 350 items\n🏊 Zone D (Pool): 200 items\n🏋️ Zone E (Gym): 150 items\n🎭 Zone F (Events): 180 items\n🚗 Zone G (Parking): 45 items\n🌳 Zone H (Exterior): 25 items"
          break
          
        case 'filterByCategory':
          response.text = "Category breakdown:\n\n💡 Lighting: 850 items\n🪑 Furniture: 620 items\n🚿 Bathroom Fixtures: 480 items\n🖼️ Art & Decor: 390 items\n🏗️ Construction Materials: 310 items\n🎨 Finishes: 280 items\n📺 Electronics: 150 items\n🔐 Security: 120 items"
          break
          
        case 'viewAll':
          updateState({ currentStage: 'key-elements' })
          response.text = "Loading complete item list... Moving to compliance analysis."
          response.type = 'success'
          break
          
        case 'applyFixes':
          response.text = "✅ Applied moisture-resistant alternatives for all bathroom wood veneers. Updated 23 items."
          response.type = 'success'
          updateState({ currentStage: 'supplier-review' })
          break
          
        case 'viewAlternates':
          response.text = "Alternative materials for bathroom zones:\n\n• Porcelain tiles (water-resistant, similar aesthetics)\n• Luxury vinyl planks (100% waterproof)\n• Sealed natural stone (premium option)\n• Epoxy-coated surfaces (industrial grade)"
          break
          
        case 'compareTop3':
          updateState({ currentStage: 'supplier-comparison' })
          response.text = "Loading comparison matrix for top 3 suppliers..."
          response.type = 'success'
          break
          
        case 'selectSuppliers':
          updateState({ currentStage: 'sample-requests' })
          response.text = "Excellent choices! Moving to sample requests. Would you like to request physical samples before placing orders?"
          response.type = 'success'
          break
          
        case 'requestAll':
          response.text = "📦 Sample requests sent to all selected suppliers. Expected delivery: 3-5 business days."
          response.type = 'success'
          updateState({ currentStage: 'rfq-bidding' })
          break
          
        case 'sendNow':
          response.text = "📨 RFQs dispatched to 5 suppliers. You'll receive quotes within 24-48 hours. I'll notify you as they arrive."
          response.type = 'success'
          updateState({ currentStage: 'supplier-selection' })
          break
          
        case 'optimizeCost':
          response.text = "💰 Optimized for lowest total landed cost. Potential savings: $47,000 (8.3% below budget)."
          response.type = 'success'
          updateState({ currentStage: 'digital-contract' })
          break
          
        case 'sendForSignature':
          response.text = "✍️ DocuSign envelopes sent to all parties. Tracking links available in your email."
          response.type = 'success'
          updateState({ currentStage: 'funds-transfer' })
          break
          
        case 'viaEscrow':
          response.text = "🏦 Escrow account created. 30% deposit ($375,000) transferred. Funds will be released upon delivery confirmation."
          response.type = 'success'
          updateState({ currentStage: 'production-delivery' })
          break
          
        case 'requestPhotos':
          response.text = "📸 Photo request sent to Factory A. They typically respond within 2-4 hours."
          response.type = 'success'
          break
          
        case 'continue':
          updateState({ currentStage: 'shipment-tracking' })
          response.text = "Production proceeding smoothly. Moving to shipment tracking."
          response.type = 'success'
          break
          
        case 'viewMap':
          response.text = "🗺️ Live tracking enabled. Current location: Pacific Ocean, 2,500km from destination. ETA: Sep 28, 2024."
          response.type = 'success'
          break
          
        case 'setAlerts':
          response.text = "🔔 Alerts configured for: Customs clearance, Port arrival, Final delivery."
          response.type = 'success'
          updateState({ currentStage: 'defect-management' })
          break
          
        case 'activateScanner':
          response.text = "📷 Camera activated. Point at any barcode to instantly access item details and history."
          response.type = 'success'
          break
          
        case 'runDemo':
          if (onRunDemo) {
            onRunDemo()
            response.text = "🎬 Starting demo with Miami Beach Hotel renovation project..."
          } else {
            updateState({ currentStage: 'upload-parsing' })
            response.text = "🎬 Starting demo simulation..."
          }
          response.type = 'system'
          break
          
        default:
          response.text = `Processing ${action}...`
          break
      }

      setIsTyping(false)
      setMessages(prev => [...prev, response])
    }, 800 + Math.random() * 400)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response with context awareness
    setTimeout(() => {
      let aiResponse = ''
      let actions: Action[] | undefined
      
      // Natural language processing for common queries
      const lowerInput = inputValue.toLowerCase()
      
      if (lowerInput.includes('status')) {
        aiResponse = `Current project status:\n\n📊 Stage: ${state.currentStage}\n📁 Files: ${state.projectData?.files?.length || 0} uploaded\n🏢 Zones: ${state.projectData?.extractedData?.zoneCount || 0} identified\n📦 Items: ${state.projectData?.extractedData?.itemCount || 0} extracted`
      } else if (lowerInput.includes('help')) {
        aiResponse = "I can help you with:\n\n• Uploading and parsing project files\n• Finding qualified suppliers\n• Comparing quotes and lead times\n• Managing RFQs and contracts\n• Tracking production and shipments\n• Handling defects and quality issues\n\nWhat would you like to focus on?"
        actions = [
          { text: 'Start New Project', action: 'startUpload', primary: true, icon: '🚀' },
          { text: 'View Guide', action: 'viewGuide', icon: '📚' }
        ]
      } else if (lowerInput.includes('supplier') || lowerInput.includes('vendor')) {
        aiResponse = "I can help you find suppliers. What specific category or product are you looking for?"
        actions = [
          { text: 'View All Suppliers', action: 'viewSuppliers', icon: '👥' },
          { text: 'Filter by Category', action: 'filterSuppliers', icon: '🔍' }
        ]
      } else if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('budget')) {
        aiResponse = "Let me analyze the pricing across your project. Would you like to see cost breakdowns by zone, category, or supplier?"
        actions = [
          { text: 'By Zone', action: 'costByZone', icon: '🏢' },
          { text: 'By Category', action: 'costByCategory', icon: '📦' },
          { text: 'By Supplier', action: 'costBySupplier', icon: '👥' }
        ]
      } else if (lowerInput.includes('lead time') || lowerInput.includes('delivery') || lowerInput.includes('when')) {
        aiResponse = "Current lead times range from 4-8 weeks depending on the supplier and product category. Would you like to optimize for fastest delivery?"
        actions = [
          { text: 'Optimize Speed', action: 'optimizeSpeed', primary: true, icon: '⚡' },
          { text: 'View Timeline', action: 'viewTimeline', icon: '📅' }
        ]
      } else {
        // Context-aware default response based on current stage
        const stageResponses: { [key: string]: string } = {
          'idle': "I'm ready to help you start a new procurement project. Would you like to upload your files or see a demo?",
          'upload-parsing': "I'm currently processing your files. This usually takes 10-30 seconds.",
          'key-elements': "I'm analyzing compliance requirements and identifying any issues that need attention.",
          'supplier-review': "I'm matching suppliers to your requirements. You can filter by various criteria.",
          'supplier-comparison': "Let's compare the top suppliers to find the best fit for your project.",
          'sample-requests': "Sample requests help verify quality before committing to large orders.",
          'rfq-bidding': "RFQs are being sent to selected suppliers. Quotes typically arrive within 24-48 hours.",
          'supplier-selection': "Time to select the winning bids. I can optimize for cost or speed.",
          'digital-contract': "Contracts are ready for signature. Using DocuSign for quick execution.",
          'funds-transfer': "Payment processing via escrow ensures secure transactions.",
          'production-delivery': "Production is underway. I'm tracking progress across all suppliers.",
          'shipment-tracking': "Shipments are in transit. Live tracking available.",
          'defect-management': "Quality control phase. Use the barcode scanner to quickly identify and track issues."
        }
        aiResponse = stageResponses[state.currentStage] || `I understand you're asking about "${inputValue}". Let me help you with that.`
      }
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponse,
        actions,
        timestamp: new Date(),
        type: 'text'
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="chat-panel modern-chat">
      <div className="chat-header glass-effect">
        <div className="chat-sync-indicator" title="Synced with dashboard"></div>
        <div className="chat-header-main">
          <div className="chat-avatar">
            <span className="avatar-emoji">🤖</span>
            <span className="avatar-status"></span>
          </div>
          <div className="chat-header-info">
            <h3 className="chat-title">SupplyX Assistant</h3>
            <span className="chat-subtitle">
              {state.currentStage === 'idle' ? 'Ready to help' : 
               state.currentStage === 'demo-starting' ? 'Demo starting...' :
               `Stage: ${state.currentStage.replace(/-/g, ' ')}`}
            </span>
          </div>
        </div>
        <div className="chat-header-actions">
          <button 
            className="chat-action-btn" 
            title="Clear chat"
            onClick={() => setMessages([{
              id: '1',
              sender: 'ai',
              text: "Chat cleared. How can I help you?",
              timestamp: new Date()
            }])}
          >
            <span>🗑️</span>
          </button>
          <button className="chat-action-btn" title="Settings">
            <span>⚙️</span>
          </button>
        </div>
      </div>

      <div className="chat-messages-container">
        {showHighlightPrompt && selectedText && (
          <div className="highlight-prompt glass-effect fade-in">
            <div className="highlight-content">
              <span className="highlight-icon">✨</span>
              <span className="highlight-text">Text highlighted from {selectedText.source}</span>
            </div>
            <div className="highlight-actions">
              <button 
                className="highlight-action-btn primary"
                onClick={handleHighlightChat}
              >
                <span>💬</span> Chat about this
              </button>
              <button 
                className="highlight-action-btn"
                onClick={() => setShowHighlightPrompt(false)}
              >
                <span>✖️</span> Dismiss
              </button>
            </div>
          </div>
        )}
        <div className="chat-messages">
          {messages.map(message => (
            <div key={message.id} className={`message ${message.sender} ${message.type || ''} fade-in`}>
              {message.sender === 'ai' && (
                <div className="message-avatar">
                  <span>🤖</span>
                </div>
              )}
              <div className="message-bubble">
                <div className="message-content">
                  <p className="message-text">{message.text}</p>
                  {message.actions && (
                    <div className="message-actions">
                      {message.actions.map((action, index) => (
                        <button
                          key={index}
                          className={`action-btn ${action.variant || (action.primary ? 'primary' : 'secondary')} hover-lift`}
                          onClick={() => handleActionClick(action.action, action.text)}
                        >
                          {action.icon && <span className="action-icon">{action.icon}</span>}
                          <span className="action-text">{action.text}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {message.timestamp && (
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
              {message.sender === 'user' && (
                <div className="message-avatar user">
                  <span>👤</span>
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="message ai typing fade-in">
              <div className="message-avatar">
                <span>🤖</span>
              </div>
              <div className="message-bubble">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Quick actions bar */}
        {showQuickActions && state.currentStage !== 'idle' && (
          <div className="quick-actions-bar">
            <button className="quick-action" onClick={() => handleActionClick('status', 'Check Status')}>
              <span>📊</span> Status
            </button>
            <button className="quick-action" onClick={() => handleActionClick('help', 'Get Help')}>
              <span>❓</span> Help
            </button>
            <button className="quick-action" onClick={() => handleActionClick('viewTimeline', 'View Timeline')}>
              <span>📅</span> Timeline
            </button>
            {highlightedTexts.length > 0 && (
              <button className="quick-action highlight-count" title={`${highlightedTexts.length} highlighted text${highlightedTexts.length > 1 ? 's' : ''}`}>
                <span>🖍️</span> {highlightedTexts.length}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="chat-input-container">
        <div className="chat-input">
          <button 
            className="input-action" 
            title="Attach file"
            onClick={() => {
              const fileInput = document.getElementById('chat-file-upload') as HTMLInputElement
              fileInput?.click()
            }}
          >
            <span>📎</span>
          </button>
          <input
            id="chat-file-upload"
            type="file"
            multiple
            style={{ display: 'none' }}
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                if (onFileUpload) {
                  // Use the parent's file upload handler
                  onFileUpload(e.target.files)
                  
                  // Add a message about file upload
                  const uploadMessage: Message = {
                    id: `upload-${Date.now()}`,
                    sender: 'user',
                    text: `Uploading ${e.target.files.length} file(s)...`,
                    timestamp: new Date()
                  }
                  setMessages(prev => [...prev, uploadMessage])
                  
                  // Add processing message
                  setIsTyping(true)
                  setTimeout(() => {
                    const processMessage: Message = {
                      id: `process-${Date.now()}`,
                      sender: 'ai',
                      text: `Processing ${e.target.files!.length} file(s). Extracting requirements...`,
                      timestamp: new Date(),
                      type: 'success'
                    }
                    setMessages(prev => [...prev, processMessage])
                    setIsTyping(false)
                  }, 500)
                } else {
                  // Fallback if no handler provided
                  updateState({ 
                    currentStage: 'upload-parsing',
                    projectActive: true
                  })
                  
                  // Add a message about file upload
                  const uploadMessage: Message = {
                    id: `upload-${Date.now()}`,
                    sender: 'user',
                    text: `Uploading ${e.target.files.length} file(s)...`,
                    timestamp: new Date()
                  }
                  setMessages(prev => [...prev, uploadMessage])
                  
                  // Simulate file processing
                  setIsTyping(true)
                  setTimeout(() => {
                    const processMessage: Message = {
                      id: `process-${Date.now()}`,
                      sender: 'ai',
                      text: `Processing ${e.target.files!.length} file(s). Extracting requirements...`,
                      timestamp: new Date(),
                      type: 'success'
                    }
                    setMessages(prev => [...prev, processMessage])
                    setIsTyping(false)
                    
                    // Move to key elements stage after processing
                    setTimeout(() => {
                      updateState({ currentStage: 'key-elements' })
                    }, 3000)
                  }, 500)
                }
              }
            }}
          />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask anything or type a command..."
            className="chat-text-input"
          />
          <button 
            onClick={handleSendMessage} 
            disabled={!inputValue.trim()}
            className="send-button"
          >
            <span>↗️</span>
          </button>
        </div>
        <div className="input-hints">
          <span className="hint">Try: "Show suppliers under $100k" or "Filter by 4 week lead time"</span>
        </div>
      </div>
    </div>
  )
}