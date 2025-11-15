import React, { useState } from 'react'
import './App.css'
import './styles/dashboard.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard')

  return (
    <div className="app-root">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="content">
        <Dashboard activeSection={activeSection} />
      </main>
    </div>
  )
}
