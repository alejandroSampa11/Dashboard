import React from 'react'
import { MdWarning } from 'react-icons/md'

export default function ProjectsAttention({ projects }) {
  return (
    <div className="projects-attention">
      <h3><MdWarning style={{verticalAlign:'middle', marginRight:8, color:'#ef4444'}} /> Top 2 Proyectos que Requieren Atención</h3>
      <div className="attention-list">
        {projects.map((project, i) => (
          <div key={i} className="attention-item">
            <div className="attention-header">
              <div className="project-name">{project.name}</div>
              <div className={`priority-badge ${project.priority}`}>
                {project.priority === 'high' ? 'Alta' : 'Media'}
              </div>
            </div>
            <div className="attention-issues">
              {project.issues.map((issue, j) => (
                <div key={j} className="issue-tag">
                  <span className="issue-icon">•</span>
                  {issue}
                </div>
              ))}
            </div>
            <div className="attention-meta">
              <span>Líder: {project.leader}</span>
              <span>Retraso: {project.delay}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
