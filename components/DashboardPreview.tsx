'use client'

import { 
  Home, 
  Users, 
  FileText, 
  Search, 
  Briefcase, 
  Share2, 
  DollarSign, 
  Gift, 
  FileCheck, 
  Workflow,
  TrendingUp,
  BarChart3
} from 'lucide-react'

export function DashboardPreview() {
  const menuItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: Users, label: 'Partners', active: false },
    { icon: FileText, label: 'Applications', active: false },
    { icon: Search, label: 'Partner Directory', active: false },
    { icon: Briefcase, label: 'Deals', active: false },
    { icon: Share2, label: 'Referrals', active: false },
    { icon: DollarSign, label: 'Commissions', active: false },
    { icon: Gift, label: 'Incentives', active: false },
    { icon: FileCheck, label: 'Content', active: false },
    { icon: Workflow, label: 'Flows', active: false },
  ]

  const metrics = [
    { label: 'Pipeline', value: '$1,398,000', growth: '+12.5%', color: 'text-emerald-600' },
    { label: 'Bookings', value: '$525,000', growth: '+8.2%', color: 'text-emerald-600' },
    { label: 'ACV', value: '$262,500', growth: '+5.1%', color: 'text-emerald-600' },
    { label: 'Deals', value: '14', growth: '+16.7%', color: 'text-emerald-600' },
    { label: 'Win Rate', value: '40.0%', growth: '+3.2%', color: 'text-emerald-600' },
    { label: 'Cycle', value: '0d', growth: '-12%', color: 'text-emerald-600' },
  ]

  const chartData = [
    { month: 'Jan', value: 75 },
    { month: 'Feb', value: 82 },
    { month: 'Mar', value: 68 },
    { month: 'Apr', value: 90 },
    { month: 'May', value: 78 },
    { month: 'Jun', value: 85 },
  ]

  const maxValue = Math.max(...chartData.map(d => d.value))

  return (
    <div className="relative max-w-7xl mx-auto px-6 -mt-32">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="flex">
          {/* Sidebar */}
          <aside className="w-56 bg-slate-50 border-r border-slate-200 py-6">
            <nav className="space-y-1 px-3">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      item.active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                )
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Dashboard</h2>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-8 bg-slate-50/50">
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition-shadow"
                  >
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
                      {metric.label}
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mb-1">
                      {metric.value}
                    </div>
                    <div className={`text-xs font-semibold ${metric.color}`}>
                      {metric.growth}
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Current Pipeline Chart */}
                <div className="bg-white rounded-xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900 mb-6">Current Pipeline</h3>
                  <div className="flex items-end justify-between h-48 gap-3">
                    {chartData.map((data, idx) => (
                      <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-slate-100 rounded-t-lg relative overflow-hidden group cursor-pointer">
                          <div
                            className="bg-gradient-to-t from-slate-800 to-slate-600 rounded-t-lg transition-all duration-500 group-hover:from-purple-600 group-hover:to-purple-500"
                            style={{
                              height: `${(data.value / maxValue) * 180}px`,
                            }}
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-500">{data.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partner Health Card */}
                <div className="bg-white rounded-xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900 mb-6">Partner Health</h3>
                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">Total Partners</span>
                        <span className="font-semibold text-slate-900">248</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-slate-600 to-slate-800 rounded-full" style={{ width: '100%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">Healthy</span>
                        <span className="font-semibold text-emerald-600">186</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full" style={{ width: '75%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">Unhealthy</span>
                        <span className="font-semibold text-orange-600">41</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" style={{ width: '16.5%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">Portal Access</span>
                        <span className="font-semibold text-purple-600">189</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full" style={{ width: '76%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
