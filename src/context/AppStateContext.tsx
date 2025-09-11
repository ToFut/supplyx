import { createContext, useContext, useState, ReactNode } from 'react'

interface AppState {
  currentRole: 'buyer' | 'supplier'
  currentView: string
  currentStage: string
  currentProjectId: string
  projectActive: boolean
  extractedItems: number
  suppliers: any[]
  orders: any[]
  alertCount: number
  isSimulationPaused: boolean
  // Enhanced workflow data
  projectData: {
    id?: string
    name?: string
    files?: File[]
    extractedData?: any
    keyElements?: any[]
    supplierMatches?: any[]
    samples?: any[]
    rfqs?: any[]
    quotes?: any[]
    selectedSuppliers?: any[]
    contracts?: any[]
    payments?: any[]
    production?: any[]
    shipments?: any[]
    defects?: any[]
  }
  kpis: {
    onTimePercent: number
    budgetVariance: number
    defectRate: number
    avgResponseTime: string
  }
}

interface AppStateContextType {
  state: AppState
  updateState: (updates: Partial<AppState>) => void
  switchRole: (role: 'buyer' | 'supplier') => void
  toggleSimulation: () => void
}

const initialState: AppState = {
  currentRole: 'buyer',
  currentView: 'home',
  currentStage: 'idle',
  currentProjectId: 'miami-beach-hotel',
  projectActive: false,
  extractedItems: 0,
  suppliers: [],
  orders: [],
  alertCount: 0,
  isSimulationPaused: false,
  projectData: {
    files: [],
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
    onTimePercent: 0,
    budgetVariance: 0,
    defectRate: 0,
    avgResponseTime: '0h'
  }
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState)

  const updateState = (updates: Partial<AppState>) => {
    setState(current => ({ ...current, ...updates }))
  }

  const switchRole = (role: 'buyer' | 'supplier') => {
    setState(current => ({
      ...initialState,
      currentRole: role,
    }))
  }

  const toggleSimulation = () => {
    setState(current => ({
      ...current,
      isSimulationPaused: !current.isSimulationPaused
    }))
  }

  return (
    <AppStateContext.Provider value={{ state, updateState, switchRole, toggleSimulation }}>
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const context = useContext(AppStateContext)
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider')
  }
  return context
}

