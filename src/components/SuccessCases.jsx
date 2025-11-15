import React from 'react'
import { MdStars } from 'react-icons/md'

export default function SuccessCases({ cases }) {
  return (
    <div className="success-cases">
      <h3><MdStars style={{verticalAlign:'middle', marginRight:8, color:'#f59e0b'}} /> Casos de Éxito del Mes</h3>
      <div className="success-list">
        {cases.map((successCase, i) => (
          <div key={i} className="success-item">
            <div className="success-header">
              <div className="project-name">{successCase.name}</div>
              <div className="success-badge">Completado</div>
            </div>
            <div className="success-description">{successCase.description}</div>
            <div className="success-metrics">
              {successCase.metrics.map((metric, j) => (
                <div key={j} className="metric-item">
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value success">{metric.value}</div>
                </div>
              ))}
            </div>
            <div className="success-meta">
              <span>Líder: {successCase.leader}</span>
              <span>Equipo: {successCase.team}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
