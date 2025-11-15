import React from 'react'

export default function StatCard({ icon, label, value, change }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-body">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
      <div className={`stat-change ${change && change.startsWith('+') ? 'up' : 'down'}`}>
        {change}
      </div>
    </div>
  )
}
