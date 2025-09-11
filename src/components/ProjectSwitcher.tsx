import { useState, useRef, useEffect } from 'react'
import { useAppState } from '../context/AppStateContext'
import { DEMO_PROJECTS } from '../types'
import type { Project } from '../types'

export default function ProjectSwitcher() {
  const { state, updateState } = useAppState()
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentProject = DEMO_PROJECTS.find(p => p.id === state.currentProjectId) || DEMO_PROJECTS[0]
  
  const filteredProjects = DEMO_PROJECTS.filter(project => 
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleProjectSwitch = (project: Project) => {
    updateState({
      currentProjectId: project.id,
      currentStage: project.currentStage,
      projectActive: true,
      alertCount: project.alerts?.count || 0
    })
    setIsOpen(false)
    setSearchQuery('')
  }

  const getStageColor = (stage: string) => {
    const stageColors: { [key: string]: string } = {
      'upload-parsing': 'bg-gray-500',
      'key-elements': 'bg-blue-500',
      'supplier-review': 'bg-indigo-500',
      'supplier-comparison': 'bg-purple-500',
      'sample-requests': 'bg-pink-500',
      'rfq-bidding': 'bg-orange-500',
      'supplier-selection': 'bg-yellow-500',
      'digital-contract': 'bg-green-500',
      'funds-transfer': 'bg-teal-500',
      'production-delivery': 'bg-cyan-500',
      'shipment-tracking': 'bg-sky-500',
      'defect-management': 'bg-red-500'
    }
    return stageColors[stage] || 'bg-gray-500'
  }

  const getStatusBadge = (status: string) => {
    const statusStyles: { [key: string]: string } = {
      'active': 'bg-green-100 text-green-800',
      'completed': 'bg-blue-100 text-blue-800',
      'on-hold': 'bg-yellow-100 text-yellow-800',
      'planning': 'bg-purple-100 text-purple-800'
    }
    return statusStyles[status] || 'bg-gray-100 text-gray-800'
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date)
  }

  return (
    <div className="project-switcher" ref={dropdownRef}>
      <button
        className="project-switcher-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="project-current">
          <span className="project-thumbnail">{currentProject.thumbnail}</span>
          <div className="project-info">
            <div className="project-name">{currentProject.name}</div>
            <div className="project-meta">
              <span className={`project-status-badge ${getStatusBadge(currentProject.status)}`}>
                {currentProject.status}
              </span>
              <span className="project-location">{currentProject.location}</span>
            </div>
          </div>
          <div className="project-progress">
            <div className="progress-text">{currentProject.progress}%</div>
            <div className="progress-bar-mini">
              <div 
                className="progress-fill"
                style={{ width: `${currentProject.progress}%` }}
              />
            </div>
          </div>
          <span className="dropdown-arrow">▼</span>
        </div>
      </button>

      {isOpen && (
        <div className="project-dropdown">
          <div className="dropdown-header">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="project-search"
              autoFocus
            />
            <button 
              className="add-project-btn"
              title="Create new project"
            >
              <span>➕</span>
            </button>
          </div>

          <div className="project-list">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className={`project-item ${project.id === currentProject.id ? 'active' : ''}`}
                onClick={() => handleProjectSwitch(project)}
              >
                <div className="project-item-header">
                  <span className="project-item-thumbnail">{project.thumbnail}</span>
                  <div className="project-item-info">
                    <div className="project-item-name">{project.name}</div>
                    <div className="project-item-client">{project.client}</div>
                    <div className="project-item-location">{project.location}</div>
                  </div>
                  {project.alerts && project.alerts.count > 0 && (
                    <div className="project-alerts">
                      {project.alerts.critical > 0 && (
                        <span className="alert-badge critical">
                          {project.alerts.critical}
                        </span>
                      )}
                      {project.alerts.warnings > 0 && (
                        <span className="alert-badge warning">
                          {project.alerts.warnings}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="project-item-details">
                  <div className="detail-row">
                    <span className="detail-label">Stage:</span>
                    <div className="stage-indicator">
                      <span className={`stage-dot ${getStageColor(project.currentStage)}`} />
                      <span className="stage-name">
                        {project.currentStage.replace(/-/g, ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="detail-row">
                    <span className="detail-label">Progress:</span>
                    <div className="progress-container">
                      <div className="progress-bar-small">
                        <div 
                          className="progress-fill"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="progress-percentage">{project.progress}%</span>
                    </div>
                  </div>

                  <div className="detail-row">
                    <span className="detail-label">Budget:</span>
                    <div className="budget-info">
                      <span className="budget-spent">{formatCurrency(project.spent)}</span>
                      <span className="budget-separator">/</span>
                      <span className="budget-total">{formatCurrency(project.budget)}</span>
                      {project.savings > 0 && (
                        <span className="budget-savings">
                          (saved {formatCurrency(project.savings)})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="detail-row">
                    <span className="detail-label">Timeline:</span>
                    <div className="timeline-info">
                      <span>{formatDate(project.startDate)}</span>
                      <span className="timeline-separator">→</span>
                      <span>{formatDate(project.expectedCompletion)}</span>
                    </div>
                  </div>

                  <div className="detail-row stats">
                    <div className="stat">
                      <span className="stat-value">{project.itemCount.toLocaleString()}</span>
                      <span className="stat-label">items</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{project.supplierCount}</span>
                      <span className="stat-label">suppliers</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{project.team.length}</span>
                      <span className="stat-label">team</span>
                    </div>
                  </div>
                </div>

                <div className="project-item-footer">
                  <span className={`priority-badge priority-${project.priority}`}>
                    {project.priority} priority
                  </span>
                  <span className="category-badge">{project.category}</span>
                  <span className="last-activity">
                    Last activity: {new Date(project.lastActivity).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="dropdown-footer">
            <button className="view-all-btn">
              View All Projects ({DEMO_PROJECTS.length})
            </button>
          </div>
        </div>
      )}
    </div>
  )
}