'use client'

import { TrendingUp } from 'lucide-react'

export function DashboardPreview() {
  return (
    <div className="relative max-w-7xl mx-auto px-6 -mt-16 pb-16">
      <div className="bg-white rounded-t-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Dashboard Header Peek - Only show top navigation bar */}
        <div className="bg-white px-8 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Dashboard</h2>
            <p className="text-sm text-slate-500">Overview of your partner ecosystem</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <TrendingUp className="h-4 w-4 inline mr-2" />
              Analytics
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
