import React from 'react'

export default function TopBar() {
  return (
    <header className="topbar">

      <div className="topbar-actions">
        <select className="select">
          <option>Last 30 Days</option>
          <option>Last 7 Days</option>
          <option>Last 90 Days</option>
        </select>
        <select className="select">
          <option>All Accounts</option>
          <option>Checking</option>
        </select>
        <button className="btn primary">Export Report</button>
      </div>
    </header>
  )
}
