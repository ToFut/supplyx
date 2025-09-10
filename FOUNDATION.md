<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SupplyX - Intelligent Procurement Platform</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary: #2563eb;
            --primary-dark: #1e40af;
            --secondary: #10b981;
            --danger: #ef4444;
            --warning: #f59e0b;
            --surface: #ffffff;
            --background: #f1f5f9;
            --text: #0f172a;
            --text-secondary: #64748b;
            --border: #e2e8f0;
            --chat-bg: #f8fafc;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: var(--background);
            color: var(--text);
            height: 100vh;
            overflow: hidden;
        }

        /* Main Layout */
        .app-container {
            display: flex;
            height: 100vh;
        }

        /* Sidebar Navigation */
        .sidebar {
            width: 80px;
            background: var(--surface);
            border-right: 1px solid var(--border);
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 1rem 0;
        }

        .logo {
            width: 48px;
            height: 48px;
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            margin-bottom: 2rem;
            cursor: pointer;
        }

        .nav-item {
            width: 56px;
            height: 56px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            margin: 0.5rem 0;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s;
            position: relative;
        }

        .nav-item:hover {
            background: var(--background);
        }

        .nav-item.active {
            background: var(--background);
            color: var(--primary);
        }

        .nav-icon {
            font-size: 1.25rem;
            margin-bottom: 0.25rem;
        }

        .nav-label {
            font-size: 0.625rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .nav-badge {
            position: absolute;
            top: 12px;
            right: 12px;
            background: var(--danger);
            color: white;
            font-size: 0.625rem;
            padding: 2px 6px;
            border-radius: 10px;
        }

        /* Main Content Area */
        .main-content {
            flex: 1;
            display: flex;
            flex-direction: column;
        }

        /* Header */
        .header {
            height: 60px;
            background: var(--surface);
            border-bottom: 1px solid var(--border);
            display: flex;
            align-items: center;
            padding: 0 2rem;
            justify-content: space-between;
        }

        .project-selector {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .project-dropdown {
            padding: 0.5rem 1rem;
            border: 1px solid var(--border);
            border-radius: 8px;
            background: var(--surface);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: 500;
        }

        .workflow-stage {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.25rem 0.75rem;
            background: var(--primary);
            color: white;
            border-radius: 20px;
            font-size: 0.75rem;
            font-weight: 600;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .role-toggle {
            display: flex;
            background: var(--background);
            border-radius: 8px;
            padding: 4px;
        }

        .role-btn {
            padding: 0.5rem 1rem;
            border: none;
            background: transparent;
            cursor: pointer;
            border-radius: 6px;
            font-size: 0.875rem;
            transition: all 0.2s;
        }

        .role-btn.active {
            background: white;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        /* Content Grid */
        .content-grid {
            flex: 1;
            display: grid;
            grid-template-columns: 1fr 450px;
            gap: 1.5rem;
            padding: 1.5rem;
            overflow: hidden;
        }

        /* Dashboard Panel */
        .dashboard-panel {
            background: var(--surface);
            border-radius: 12px;
            padding: 1.5rem;
            overflow-y: auto;
            position: relative;
        }

        /* Chat Panel */
        .chat-panel {
            background: var(--surface);
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        .chat-header {
            padding: 1rem 1.5rem;
            border-bottom: 1px solid var(--border);
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .chat-title {
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .status-indicator {
            width: 8px;
            height: 8px;
            background: var(--secondary);
            border-radius: 50%;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }

        /* Chat Messages */
        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .message {
            display: flex;
            gap: 0.75rem;
            animation: fadeIn 0.3s;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .message.user {
            flex-direction: row-reverse;
        }

        .message-avatar {
            width: 32px;
            height: 32px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.875rem;
            flex-shrink: 0;
        }

        .message.ai .message-avatar {
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
            color: white;
        }

        .message.user .message-avatar {
            background: var(--background);
            color: var(--text);
        }

        .message-content {
            max-width: 80%;
        }

        .message-bubble {
            padding: 0.75rem 1rem;
            border-radius: 12px;
            background: var(--chat-bg);
            white-space: pre-line;
        }

        .message.user .message-bubble {
            background: var(--primary);
            color: white;
        }

        .typing-indicator {
            display: flex;
            gap: 4px;
            padding: 0.75rem 1rem;
        }

        .typing-dot {
            width: 8px;
            height: 8px;
            background: var(--text-secondary);
            border-radius: 50%;
            animation: typing 1.4s infinite;
        }

        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes typing {
            0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
            30% { transform: translateY(-10px); opacity: 1; }
        }

        /* Action Cards in Chat */
        .action-card {
            background: white;
            border: 1px solid var(--border);
            border-radius: 8px;
            padding: 1rem;
            margin-top: 0.5rem;
        }

        .action-options {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }

        .action-btn {
            padding: 0.5rem 1rem;
            border: 1px solid var(--border);
            border-radius: 6px;
            background: white;
            cursor: pointer;
            font-size: 0.875rem;
            transition: all 0.2s;
        }

        .action-btn:hover {
            background: var(--background);
            border-color: var(--primary);
            color: var(--primary);
        }

        .action-btn.primary {
            background: var(--primary);
            color: white;
            border-color: var(--primary);
        }

        .action-btn.primary:hover {
            background: var(--primary-dark);
        }

        /* Extraction Card */
        .extraction-card {
            background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
            border: 1px solid #0284c7;
            border-radius: 8px;
            padding: 1rem;
            margin-top: 0.5rem;
        }

        .extraction-progress {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1rem;
        }

        .progress-spinner {
            width: 24px;
            height: 24px;
            border: 3px solid var(--border);
            border-top-color: var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        .extraction-results {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .extraction-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
        }

        .extraction-item.complete {
            color: var(--secondary);
        }

        /* Supplier Match Card */
        .supplier-match-card {
            background: white;
            border: 1px solid var(--border);
            border-radius: 8px;
            padding: 1rem;
            margin-top: 0.5rem;
        }

        .supplier-header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 0.75rem;
        }

        .supplier-name {
            font-weight: 600;
            font-size: 0.875rem;
        }

        .match-score {
            padding: 0.25rem 0.5rem;
            background: var(--secondary);
            color: white;
            border-radius: 12px;
            font-size: 0.75rem;
            font-weight: 600;
        }

        .supplier-details {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.5rem;
            font-size: 0.75rem;
            color: var(--text-secondary);
            margin-bottom: 0.75rem;
        }

        /* Chat Input */
        .chat-input-container {
            padding: 1rem 1.5rem;
            border-top: 1px solid var(--border);
            background: var(--chat-bg);
        }

        .chat-input-wrapper {
            display: flex;
            gap: 0.75rem;
            align-items: center;
        }

        .chat-input {
            flex: 1;
            padding: 0.75rem 1rem;
            border: 1px solid var(--border);
            border-radius: 8px;
            font-size: 0.875rem;
            background: white;
            resize: none;
            font-family: inherit;
        }

        .chat-input:focus {
            outline: none;
            border-color: var(--primary);
        }

        .upload-btn {
            width: 36px;
            height: 36px;
            border-radius: 8px;
            border: 1px solid var(--border);
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }

        .upload-btn:hover {
            border-color: var(--primary);
            color: var(--primary);
        }

        .send-btn {
            width: 36px;
            height: 36px;
            border-radius: 8px;
            background: var(--primary);
            color: white;
            border: none;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }

        .send-btn:hover {
            background: var(--primary-dark);
        }

        /* Upload Zone */
        .upload-zone {
            border: 2px dashed var(--primary);
            border-radius: 12px;
            padding: 3rem;
            text-align: center;
            background: linear-gradient(135deg, #eff6ff, #dbeafe);
            cursor: pointer;
            transition: all 0.3s;
        }

        .upload-zone:hover {
            background: linear-gradient(135deg, #dbeafe, #bfdbfe);
        }

        .upload-zone.active {
            background: linear-gradient(135deg, #bfdbfe, #93c5fd);
            border-color: var(--primary-dark);
        }

        .upload-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .upload-title {
            font-size: 1.125rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        .upload-subtitle {
            color: var(--text-secondary);
            font-size: 0.875rem;
        }

        /* Dashboard Widgets */
        .widget {
            margin-bottom: 1.5rem;
        }

        .widget-title {
            font-weight: 600;
            margin-bottom: 1rem;
            color: var(--text);
        }

        .metric-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }

        .metric-card {
            padding: 1rem;
            background: var(--background);
            border-radius: 8px;
            transition: all 0.3s;
        }

        .metric-card.updating {
            animation: pulse-bg 0.5s;
        }

        @keyframes pulse-bg {
            0% { background: var(--background); }
            50% { background: #dbeafe; }
            100% { background: var(--background); }
        }

        .metric-label {
            font-size: 0.75rem;
            color: var(--text-secondary);
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .metric-value {
            font-size: 1.5rem;
            font-weight: 600;
            margin-top: 0.25rem;
        }

        .metric-change {
            font-size: 0.75rem;
            margin-top: 0.25rem;
        }

        .metric-change.positive {
            color: var(--secondary);
        }

        /* Visualization */
        .visual-extraction {
            background: var(--background);
            border-radius: 8px;
            padding: 1rem;
            margin-top: 1rem;
        }

        .room-grid {
            display: grid;
            grid-template-columns: repeat(10, 1fr);
            gap: 4px;
            margin-top: 1rem;
        }

        .room-cell {
            aspect-ratio: 1;
            background: var(--border);
            border-radius: 2px;
            transition: all 0.3s;
        }

        .room-cell.detected {
            background: var(--primary);
            animation: detect 0.3s;
        }

        @keyframes detect {
            from { transform: scale(0); }
            to { transform: scale(1); }
        }

        .item-list {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            margin-top: 1rem;
        }

        .item-row {
            display: flex;
            justify-content: space-between;
            padding: 0.5rem;
            background: white;
            border-radius: 6px;
            font-size: 0.875rem;
            opacity: 0;
            animation: slideIn 0.3s forwards;
        }

        @keyframes slideIn {
            from { 
                opacity: 0;
                transform: translateX(-20px);
            }
            to { 
                opacity: 1;
                transform: translateX(0);
            }
        }

        /* Progress Bars */
        .progress-container {
            margin-top: 1rem;
        }

        .progress-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 0.5rem;
            font-size: 0.875rem;
        }

        .progress-bar {
            height: 8px;
            background: var(--border);
            border-radius: 4px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: var(--primary);
            border-radius: 4px;
            transition: width 0.5s ease;
        }

        /* Success State */
        .success-message {
            background: linear-gradient(135deg, #d1fae5, #a7f3d0);
            border: 1px solid var(--secondary);
            border-radius: 8px;
            padding: 1rem;
            margin-top: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .success-icon {
            font-size: 1.5rem;
        }

        /* Mobile responsiveness */
        @media (max-width: 768px) {
            .content-grid {
                grid-template-columns: 1fr;
            }

            .chat-panel {
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                height: 60vh;
                border-radius: 12px 12px 0 0;
                z-index: 100;
            }
        }
    </style>
</head>
<body>
    <div class="app-container">
        <!-- Sidebar -->
        <nav class="sidebar">
            <div class="logo">SX</div>
            
            <div class="nav-item active" data-view="home">
                <div class="nav-icon">🏠</div>
                <div class="nav-label">Home</div>
                <span class="nav-badge" id="alertBadge" style="display: none;">0</span>
            </div>
            
            <div class="nav-item" data-view="projects">
                <div class="nav-icon">📁</div>
                <div class="nav-label">Projects</div>
            </div>
            
            <div class="nav-item" data-view="orders">
                <div class="nav-icon">📦</div>
                <div class="nav-label">Orders</div>
            </div>
            
            <div class="nav-item" data-view="suppliers">
                <div class="nav-icon">🏭</div>
                <div class="nav-label">Suppliers</div>
            </div>
        </nav>

        <!-- Main Content -->
        <div class="main-content">
            <!-- Header -->
            <header class="header">
                <div class="project-selector">
                    <div class="project-dropdown" id="projectSelector">
                        <span id="projectName">No Project Selected</span>
                        <span>▼</span>
                    </div>
                    <div class="workflow-stage" id="workflowStage" style="display: none;">
                        Stage: <span id="stageName">Upload</span>
                    </div>
                </div>
                
                <div class="user-info">
                    <div class="role-toggle">
                        <button class="role-btn active" onclick="switchRole('buyer')">Buyer</button>
                        <button class="role-btn" onclick="switchRole('supplier')">Supplier</button>
                    </div>
                </div>
            </header>

            <!-- Content Grid -->
            <div class="content-grid">
                <!-- Dashboard Panel -->
                <div class="dashboard-panel" id="dashboardPanel">
                    <!-- Dynamic content loads here -->
                </div>

                <!-- Chat Panel -->
                <div class="chat-panel">
                    <div class="chat-header">
                        <div class="chat-title">
                            <span class="status-indicator"></span>
                            SupplyX Assistant
                        </div>
                        <span style="font-size: 0.75rem; color: var(--text-secondary);" id="chatStatus">Ready to help</span>
                    </div>

                    <div class="chat-messages" id="chatMessages">
                        <!-- Messages will be added here -->
                    </div>

                    <div class="chat-input-container">
                        <div class="chat-input-wrapper">
                            <button class="upload-btn" onclick="triggerUpload()">📎</button>
                            <textarea class="chat-input" id="chatInput" 
                                placeholder="Type a command or question..." 
                                rows="1"></textarea>
                            <button class="send-btn" onclick="sendMessage()">→</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Application State
        let appState = {
            currentRole: 'buyer',
            currentView: 'home',
            currentStage: 'idle',
            projectActive: false,
            extractedItems: 0,
            suppliers: [],
            orders: [],
            alertCount: 0
        };

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            startBuyerWorkflow();
        });

        // Start Buyer Workflow
        function startBuyerWorkflow() {
            setTimeout(() => {
                addMessage('ai', 'Welcome! I\'m your AI procurement assistant. Let\'s create a new project for your hotel renovation. You can either:');
                
                const actions = [
                    { text: 'Upload planning files', action: 'startUpload', primary: true },
                    { text: 'Describe your project', action: 'describeProject' },
                    { text: 'See demo', action: 'runDemo' }
                ];
                addActionCard(actions);
            }, 500);
        }

        // Add Message
        function addMessage(sender, text, isTyping = false) {
            const messagesContainer = document.getElementById('chatMessages');
            
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            
            const avatar = document.createElement('div');
            avatar.className = 'message-avatar';
            avatar.textContent = sender === 'ai' ? 'AI' : 'You';
            
            const content = document.createElement('div');
            content.className = 'message-content';
            
            if (isTyping) {
                const typingDiv = document.createElement('div');
                typingDiv.className = 'typing-indicator';
                typingDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
                content.appendChild(typingDiv);
            } else {
                const bubble = document.createElement('div');
                bubble.className = 'message-bubble';
                bubble.textContent = text;
                content.appendChild(bubble);
            }
            
            messageDiv.appendChild(avatar);
            messageDiv.appendChild(content);
            messagesContainer.appendChild(messageDiv);
            
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            return messageDiv;
        }

        // Add Action Card
        function addActionCard(actions) {
            const messagesContainer = document.getElementById('chatMessages');
            const lastMessage = messagesContainer.lastElementChild;
            
            const actionCard = document.createElement('div');
            actionCard.className = 'action-card';
            
            const actionOptions = document.createElement('div');
            actionOptions.className = 'action-options';
            
            actions.forEach(action => {
                const btn = document.createElement('button');
                btn.className = `action-btn ${action.primary ? 'primary' : ''}`;
                btn.textContent = action.text;
                btn.onclick = () => handleAction(action.action, action.text);
                actionOptions.appendChild(btn);
            });
            
            actionCard.appendChild(actionOptions);
            
            if (lastMessage && lastMessage.classList.contains('ai')) {
                lastMessage.querySelector('.message-content').appendChild(actionCard);
            }
        }

        // Handle Actions
        function handleAction(action, buttonText) {
            // Add user message
            addMessage('user', buttonText);
            
            switch(action) {
                case 'startUpload':
                    simulateUploadWorkflow();
                    break;
                case 'runDemo':
                    runFullDemo();
                    break;
                case 'describeProject':
                    addMessage('ai', 'Tell me about your project - location, number of rooms, budget, and timeline.');
                    break;
                case 'findSuppliers':
                    simulateSupplierMatching();
                    break;
                case 'approveSuppliers':
                    simulateOrderCreation();
                    break;
                case 'trackOrders':
                    simulateOrderTracking();
                    break;
                case 'reviewItems':
                    showItemReview();
                    break;
                case 'negotiate':
                    startNegotiation();
                    break;
                case 'moreOptions':
                    showMoreSuppliers();
                    break;
                case 'handleIssues':
                    handleProductionIssues();
                    break;
                case 'showDetails':
                    showIssueDetails();
                    break;
                case 'setupAlerts':
                    setupAlertPreferences();
                    break;
                case 'reviewRFQ':
                    reviewSupplierRFQ();
                    break;
                case 'allRFQs':
                    showAllRFQs();
                    break;
                case 'checkCapacity':
                    checkProductionCapacity();
                    break;
            }
        }

        // Run Full Demo
        function runFullDemo() {
            const typingMsg = addMessage('ai', '', true);
            
            setTimeout(() => {
                typingMsg.remove();
                addMessage('ai', 'Starting automated demo of the complete workflow...');
                simulateUploadWorkflow();
            }, 1000);
        }

        // Simulate Upload Workflow
        function simulateUploadWorkflow() {
            appState.currentStage = 'upload';
            updateWorkflowStage('Upload & Extract');
            
            // Show upload zone in dashboard
            const dashboard = document.getElementById('dashboardPanel');
            dashboard.innerHTML = `
                <div class="upload-zone" onclick="simulateFileUpload()">
                    <div class="upload-icon">📁</div>
                    <div class="upload-title">Drop Planning Files Here</div>
                    <div class="upload-subtitle">Floor plans, FF&E schedules, design specs</div>
                </div>
            `;
            
            const typingMsg = addMessage('ai', '', true);
            
            setTimeout(() => {
                typingMsg.remove();
                addMessage('ai', 'I\'ve prepared the upload zone. Drop your planning files or click to browse.');
                
                // Auto-trigger for demo
                setTimeout(() => {
                    simulateFileUpload();
                }, 2000);
            }, 1000);
        }

        // Simulate File Upload
        function simulateFileUpload() {
            addMessage('user', 'Uploading MiamiBeach_FloorPlans.pdf');
            
            const dashboard = document.getElementById('dashboardPanel');
            dashboard.innerHTML = `
                <div class="extraction-card">
                    <div class="extraction-progress">
                        <div class="progress-spinner"></div>
                        <span>Processing planning files...</span>
                    </div>
                    <div class="extraction-results" id="extractionResults"></div>
                </div>
                <div class="visual-extraction">
                    <h4>Detecting Rooms</h4>
                    <div class="room-grid" id="roomGrid"></div>
                </div>
            `;
            
            // Create room grid
            const roomGrid = document.getElementById('roomGrid');
            for (let i = 0; i < 100; i++) {
                const cell = document.createElement('div');
                cell.className = 'room-cell';
                roomGrid.appendChild(cell);
            }
            
            // Animate extraction
            simulateExtraction();
        }

        // Simulate Extraction Process
        function simulateExtraction() {
            const results = document.getElementById('extractionResults');
            const cells = document.querySelectorAll('.room-cell');
            let detected = 0;
            
            const extractionSteps = [
                { text: '✓ 247 rooms detected', delay: 500 },
                { text: '✓ 12 floor layouts mapped', delay: 1000 },
                { text: '✓ Hilton brand standards applied', delay: 1500 },
                { text: '✓ Hurricane requirements identified', delay: 2000 },
                { text: '✓ Calculating furniture needs...', delay: 2500 }
            ];
            
            // Animate room detection
            const roomInterval = setInterval(() => {
                if (detected < 80) {
                    cells[Math.floor(Math.random() * 100)].classList.add('detected');
                    detected++;
                } else {
                    clearInterval(roomInterval);
                }
            }, 30);
            
            // Show extraction steps
            extractionSteps.forEach(step => {
                setTimeout(() => {
                    const item = document.createElement('div');
                    item.className = 'extraction-item complete';
                    item.textContent = step.text;
                    results.appendChild(item);
                }, step.delay);
            });
            
            // Complete extraction
            setTimeout(() => {
                completeExtraction();
            }, 3500);
        }

        // Complete Extraction
        function completeExtraction() {
            appState.extractedItems = 3247;
            appState.projectActive = true;
            
            updateProjectInfo('Miami Beach Hilton', '3,247 items • $1.2M budget');
            updateWorkflowStage('Supplier Matching');
            
            const dashboard = document.getElementById('dashboardPanel');
            dashboard.innerHTML = `
                <div class="success-message">
                    <span class="success-icon">✅</span>
                    <div>
                        <strong>Extraction Complete!</strong><br>
                        3,247 furniture items identified from 247 rooms
                    </div>
                </div>
                <div class="widget" style="margin-top: 1rem;">
                    <h4>Extracted Items by Category</h4>
                    <div class="item-list" id="itemList"></div>
                </div>
            `;
            
            // Animate item list
            const categories = [
                { name: 'Beds', count: 247 },
                { name: 'Seating', count: 987 },
                { name: 'Tables', count: 412 },
                { name: 'Case Goods', count: 891 },
                { name: 'Lighting', count: 356 },
                { name: 'Outdoor', count: 354 }
            ];
            
            const itemList = document.getElementById('itemList');
            categories.forEach((cat, index) => {
                setTimeout(() => {
                    const row = document.createElement('div');
                    row.className = 'item-row';
                    row.style.animationDelay = `${index * 0.1}s`;
                    row.innerHTML = `
                        <span>${cat.name}</span>
                        <strong>${cat.count} items</strong>
                    `;
                    itemList.appendChild(row);
                }, index * 100);
            });
            
            addMessage('ai', `Perfect! I've extracted 3,247 items from your floor plans. The breakdown includes guest room furniture, restaurant seating, and outdoor pieces. All items meet Hilton brand standards and Miami's hurricane requirements.

Ready to find suppliers?`);
            
            addActionCard([
                { text: 'Find matching suppliers', action: 'findSuppliers', primary: true },
                { text: 'Review items', action: 'reviewItems' }
            ]);
        }

        // Simulate Supplier Matching
        function simulateSupplierMatching() {
            updateWorkflowStage('Finding Suppliers');
            
            const dashboard = document.getElementById('dashboardPanel');
            dashboard.innerHTML = `
                <div class="widget">
                    <h4>Matching Suppliers to Your 3,247 Items</h4>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Analyzing supplier capabilities...</span>
                            <span id="matchProgress">0%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="matchProgressBar" style="width: 0%"></div>
                        </div>
                    </div>
                    <div id="supplierResults" style="margin-top: 1.5rem;"></div>
                </div>
            `;
            
            // Animate progress
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 5;
                document.getElementById('matchProgress').textContent = `${progress}%`;
                document.getElementById('matchProgressBar').style.width = `${progress}%`;
                
                if (progress >= 100) {
                    clearInterval(progressInterval);
                    showSupplierMatches();
                }
            }, 50);
        }

        // Show Supplier Matches
        function showSupplierMatches() {
            const suppliers = [
                { 
                    name: 'Global Hospitality Furniture',
                    match: '96%',
                    items: '2,156 items',
                    price: '$890K',
                    location: 'Miami, FL',
                    delivery: '18 weeks'
                },
                {
                    name: 'Coastal Contract',
                    match: '89%',
                    items: '1,091 items',
                    price: '$420K',
                    location: 'Fort Lauderdale',
                    delivery: '20 weeks'
                }
            ];
            
            const resultsDiv = document.getElementById('supplierResults');
            
            suppliers.forEach((supplier, index) => {
                setTimeout(() => {
                    const card = document.createElement('div');
                    card.className = 'supplier-match-card';
                    card.innerHTML = `
                        <div class="supplier-header">
                            <div class="supplier-name">${supplier.name}</div>
                            <div class="match-score">${supplier.match}</div>
                        </div>
                        <div class="supplier-details">
                            <div>📦 ${supplier.items}</div>
                            <div>💰 ${supplier.price}</div>
                            <div>📍 ${supplier.location}</div>
                            <div>🚚 ${supplier.delivery}</div>
                        </div>
                    `;
                    resultsDiv.appendChild(card);
                }, index * 300);
            });
            
            setTimeout(() => {
                addMessage('ai', `I found the perfect supplier combination! 

Global Hospitality can handle your bedroom furniture (2,156 items) with their hurricane-certified products. They're local in Miami.

Coastal Contract specializes in outdoor and restaurant furniture (1,091 items) with excellent salt-corrosion resistance.

Together they cover all 3,247 items for $1.31M - saving you $485K versus retail pricing!`);
                
                addActionCard([
                    { text: 'Approve and create orders', action: 'approveSuppliers', primary: true },
                    { text: 'Negotiate pricing', action: 'negotiate' },
                    { text: 'See other options', action: 'moreOptions' }
                ]);
            }, 1000);
        }

        // Simulate Order Creation
        function simulateOrderCreation() {
            updateWorkflowStage('Creating Orders');
            appState.alertCount = 0;
            updateAlertBadge();
            
            const dashboard = document.getElementById('dashboardPanel');
            dashboard.innerHTML = `
                <div class="success-message">
                    <span class="success-icon">✅</span>
                    <div>
                        <strong>Orders Created Successfully!</strong><br>
                        2 purchase orders sent to suppliers
                    </div>
                </div>
                <div class="widget" style="margin-top: 1rem;">
                    <h4>Order Summary</h4>
                    <div class="metric-grid">
                        <div class="metric-card">
                            <div class="metric-label">Total Items</div>
                            <div class="metric-value">3,247</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-label">Total Cost</div>
                            <div class="metric-value">$1.31M</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-label">Savings</div>
                            <div class="metric-value">$485K</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-label">Delivery</div>
                            <div class="metric-value">Mar 15</div>
                        </div>
                    </div>
                </div>
            `;
            
            addMessage('ai', `Excellent! I've created purchase orders for all 3,247 items:

📋 Order #001: Global Hospitality - $890K
📋 Order #002: Coastal Contract - $420K

Both suppliers confirmed availability and delivery by March 15. Production starts Monday.

I'll monitor everything and alert you only when decisions are needed.`);
            
            addActionCard([
                { text: 'Track order progress', action: 'trackOrders', primary: true },
                { text: 'Set up alerts', action: 'setupAlerts' }
            ]);
        }

        // Simulate Order Tracking
        function simulateOrderTracking() {
            updateWorkflowStage('Production & Delivery');
            
            // Simulate some alerts
            appState.alertCount = 2;
            updateAlertBadge();
            
            const dashboard = document.getElementById('dashboardPanel');
            dashboard.innerHTML = `
                <div class="widget">
                    <h4>Production Status</h4>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Global Hospitality (2,156 items)</span>
                            <span>67%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 67%"></div>
                        </div>
                    </div>
                    <div class="progress-container" style="margin-top: 1rem;">
                        <div class="progress-header">
                            <span>Coastal Contract (1,091 items)</span>
                            <span>45%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 45%"></div>
                        </div>
                    </div>
                </div>
                <div class="widget">
                    <h4>Upcoming Deliveries</h4>
                    <div class="item-list">
                        <div class="item-row">
                            <span>Mon: 200 chairs</span>
                            <strong>Arriving</strong>
                        </div>
                        <div class="item-row">
                            <span>Wed: 150 tables</span>
                            <strong>In transit</strong>
                        </div>
                        <div class="item-row">
                            <span>Fri: 100 beds</span>
                            <strong>Loading</strong>
                        </div>
                    </div>
                </div>
            `;
            
            setTimeout(() => {
                addMessage('ai', `⚠️ I detected 2 items needing your attention:

1. Fabric selection needed for restaurant chairs (affects 150 units)
2. Customs delay on outdoor furniture (can expedite for $1,500)

Should I handle both now?`);
                
                addActionCard([
                    { text: 'Yes, handle both', action: 'handleIssues', primary: true },
                    { text: 'Show me details first', action: 'showDetails' }
                ]);
            }, 1000);
        }

        // Helper Functions
        function updateProjectInfo(name, details) {
            document.getElementById('projectName').textContent = name;
            document.getElementById('projectSelector').title = details;
        }

        function updateWorkflowStage(stage) {
            document.getElementById('workflowStage').style.display = 'flex';
            document.getElementById('stageName').textContent = stage;
        }

        function updateAlertBadge() {
            const badge = document.getElementById('alertBadge');
            if (appState.alertCount > 0) {
                badge.style.display = 'block';
                badge.textContent = appState.alertCount;
            } else {
                badge.style.display = 'none';
            }
        }

        // Switch Role
        function switchRole(role) {
            appState.currentRole = role;
            
            document.querySelectorAll('.role-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            
            // Reset and start appropriate workflow
            document.getElementById('chatMessages').innerHTML = '';
            document.getElementById('dashboardPanel').innerHTML = '';
            
            if (role === 'supplier') {
                startSupplierWorkflow();
            } else {
                startBuyerWorkflow();
            }
        }

        // Start Supplier Workflow
        function startSupplierWorkflow() {
            setTimeout(() => {
                addMessage('ai', 'Welcome back! You have 3 new RFQs worth $8.2M. The Hilton Miami Beach RFQ matches 96% of your capabilities.');
                
                addActionCard([
                    { text: 'Review Hilton RFQ', action: 'reviewRFQ', primary: true },
                    { text: 'See all RFQs', action: 'allRFQs' },
                    { text: 'Check production capacity', action: 'checkCapacity' }
                ]);
            }, 500);
        }

        // Send Message
        function sendMessage() {
            const input = document.getElementById('chatInput');
            const message = input.value.trim();
            
            if (message) {
                addMessage('user', message);
                input.value = '';
                
                // Simulate AI response
                const typingMsg = addMessage('ai', '', true);
                
                setTimeout(() => {
                    typingMsg.remove();
                    
                    // Process the message
                    if (message.toLowerCase().includes('help')) {
                        addMessage('ai', 'I can help you with:\n• Creating new projects\n• Finding suppliers\n• Managing orders\n• Tracking deliveries\n• Resolving issues\n\nWhat would you like to do?');
                    } else if (message.toLowerCase().includes('status')) {
                        addMessage('ai', 'Your Miami Beach project is 67% complete. All orders are on track for March 15 delivery. No critical issues at this time.');
                    } else {
                        addMessage('ai', 'I understand you want to: "' + message + '". Let me help you with that.');
                    }
                }, 1000);
            }
        }

        // Trigger Upload
        function triggerUpload() {
            simulateUploadWorkflow();
        }

        // Enter key to send
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                appState.currentView = item.dataset.view;
            });
        });
    </script>
</body>
</html>