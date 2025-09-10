import { useAppState } from '../context/AppStateContext'

export default function Header() {
  const { state, switchRole, toggleSimulation } = useAppState()

  return (
    <header className="header">
      <div className="project-selector">
        <div className="project-dropdown">
          <span id="projectName">
            {state.projectActive ? 'Miami Beach Hilton' : 'No Project Selected'}
          </span>
          <span>▼</span>
        </div>
        
        {state.currentStage !== 'idle' && (
          <div className="workflow-stage">
            Stage: <span>{state.currentStage}</span>
          </div>
        )}
      </div>

      {state.projectActive && state.currentStage !== 'idle' && (
        <div className="simulation-controls">
          <button 
            className="simulation-btn pause-play"
            onClick={toggleSimulation}
            title={state.isSimulationPaused ? 'Play Simulation' : 'Pause Simulation'}
          >
            <span className="simulation-icon">
              {state.isSimulationPaused ? '▶️' : '⏸️'}
            </span>
            <span className="simulation-text">
              {state.isSimulationPaused ? 'Play' : 'Pause'}
            </span>
          </button>
        </div>
      )}

      <div className="user-info">
        <div className="role-toggle">
          <button
            className={`role-btn ${state.currentRole === 'buyer' ? 'active' : ''}`}
            onClick={() => switchRole('buyer')}
          >
            Buyer
          </button>
          <button
            className={`role-btn ${state.currentRole === 'supplier' ? 'active' : ''}`}
            onClick={() => switchRole('supplier')}
          >
            Supplier
          </button>
        </div>
      </div>
    </header>
  )
}
