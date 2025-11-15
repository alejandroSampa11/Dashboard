import React from 'react'
import { MdDashboard, MdFolder, MdStar, MdAssignment, MdShowChart, MdSettings } from 'react-icons/md'

export default function Sidebar({ activeSection, onSectionChange }) {
  const sections = [
    { id: 'dashboard', label: 'Vista General', Icon: MdDashboard },
    { id: 'accounts', label: 'Proyectos', Icon: MdFolder },
    { id: 'auto-saver', label: 'Casos de Éxito', Icon: MdStar },
    { id: 'cards', label: 'Implementación', Icon: MdAssignment },
    { id: 'analytics', label: 'Analytics', Icon: MdShowChart },
    { id: 'settings', label: 'Configuración', Icon: MdSettings },
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-text" style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-0.5px' }}>Dashboard de Control</div>
      </div>

      <nav className="nav">
        {sections.map(section => {
          const IconComponent = section.Icon
          return (
            <button
              key={section.id}
              className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => onSectionChange(section.id)}
            >
              <IconComponent className="nav-icon" />
              {section.label}
            </button>
          )
        })}
      </nav>

      <div className="profile">
        <div className="avatar">AP</div>
        <div className="profile-info">
          <div className="name">Alexa Pimienta</div>
          <div className="sub">Premium Account</div>
        </div>
      </div>
    </aside>
  )
}
