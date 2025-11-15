import React from 'react'

export default function AlertPanel({ alerts }) {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="alert-panel success">
        <div className="alert-icon">✓</div>
        <div className="alert-content">
          <div className="alert-title">Todo en orden</div>
          <div className="alert-text">No hay indicadores en zona crítica</div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="alerts-container">
      {alerts.map((alert, i) => (
        <div key={i} className={`alert-panel ${alert.severity}`}>
          <div className="alert-icon">
            {alert.severity === 'critical' ? '⚠' : 'ℹ'}
          </div>
          <div className="alert-content">
            <div className="alert-title">{alert.title}</div>
            <div className="alert-text">{alert.message}</div>
            <div className="alert-value">Valor actual: <strong>{alert.currentValue}</strong></div>
          </div>
        </div>
      ))}
    </div>
  )
}
