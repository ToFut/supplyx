import { useAppState } from '../context/AppStateContext'

export default function Dashboard() {
  const { state } = useAppState()

  const renderUploadZone = () => (
    <div className="border-2 border-dashed border-primary rounded-xl p-12 text-center bg-gradient-to-br from-blue-50 to-blue-100 cursor-pointer transition-all hover:from-blue-100 hover:to-blue-200">
      <div className="text-5xl mb-4">📁</div>
      <div className="text-lg font-semibold mb-2">Drop Planning Files Here</div>
      <div className="text-text-secondary">Floor plans, FF&E schedules, design specs</div>
    </div>
  )

  const renderMetrics = () => (
    <div className="space-y-6">
      <div className="bg-surface rounded-xl p-6">
        <div className="font-semibold mb-4">Order Summary</div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-background rounded-lg transition-all">
            <div className="text-xs text-text-secondary uppercase tracking-wider">Total Items</div>
            <div className="text-2xl font-semibold mt-1">3,247</div>
          </div>
          <div className="p-4 bg-background rounded-lg transition-all">
            <div className="text-xs text-text-secondary uppercase tracking-wider">Total Cost</div>
            <div className="text-2xl font-semibold mt-1">$1.31M</div>
          </div>
          <div className="p-4 bg-background rounded-lg transition-all">
            <div className="text-xs text-text-secondary uppercase tracking-wider">Savings</div>
            <div className="text-2xl font-semibold mt-1">$485K</div>
          </div>
          <div className="p-4 bg-background rounded-lg transition-all">
            <div className="text-xs text-text-secondary uppercase tracking-wider">Delivery</div>
            <div className="text-2xl font-semibold mt-1">Mar 15</div>
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6">
        <div className="font-semibold mb-4">Production Status</div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Global Hospitality (2,156 items)</span>
              <span>67%</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '67%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Coastal Contract (1,091 items)</span>
              <span>45%</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '45%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-surface rounded-xl p-6 overflow-y-auto">
      {state.currentStage === 'idle' ? renderUploadZone() : renderMetrics()}
    </div>
  )
}

