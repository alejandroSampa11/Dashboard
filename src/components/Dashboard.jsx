import React from 'react'
import { MdNotifications, MdCheckCircle, MdFlashOn, MdBarChart, MdAttachMoney } from 'react-icons/md'
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import TopBar from './TopBar'
import StatCard from './StatCard'
import KPISection from './KPISection'
import AlertPanel from './AlertPanel'
import ProjectsAttention from './ProjectsAttention'
import SuccessCases from './SuccessCases'

// Mock data for alerts
const mockAlerts = [
  {
    severity: 'critical',
    title: 'Utilización de Jira por debajo del objetivo',
    message: 'El nivel de utilización semanal ha caído a 88%',
    currentValue: '88%'
  },
  {
    severity: 'warning',
    title: 'ROI del Protocolo en zona amarilla',
    message: 'Se requiere incrementar eficiencias para alcanzar meta de 300%',
    currentValue: '285%'
  }
]

// Mock data for projects needing attention
const mockProjectsAttention = [
  {
    name: 'Sistema de Facturación Digital',
    priority: 'high',
    leader: 'María González',
    delay: '12 días',
    issues: ['Sobrecosto 15%', 'Retrasos en aprobaciones', 'Reprocesos detectados']
  },
  {
    name: 'Migración Cloud Infrastructure',
    priority: 'medium',
    leader: 'Carlos Ramírez',
    delay: '8 días',
    issues: ['Documento A3 pendiente', 'Recursos insuficientes']
  }
]

// Mock data for success cases
const mockSuccessCases = [
  {
    name: 'Automatización de Reportes',
    leader: 'Ana Martínez',
    team: '5 personas',
    description: 'Implementación exitosa del protocolo completo con resultados sobresalientes',
    metrics: [
      { label: 'Tiempo', value: '-20% vs estimado' },
      { label: 'Presupuesto', value: 'Dentro de rango' },
      { label: 'Calidad', value: '9.5/10' }
    ]
  },
  {
    name: 'Portal de Autoservicio',
    leader: 'Roberto Silva',
    team: '8 personas',
    description: 'Entrega anticipada con alta satisfacción del usuario final',
    metrics: [
      { label: 'Tiempo', value: '-5 días' },
      { label: 'Adopción', value: '95%' },
      { label: 'ROI', value: '340%' }
    ]
  }
]

// Datos para gráficos
const projectBalanceData = [
  { month: 'Jul', activos: 28, completados: 12, retrasados: 5 },
  { month: 'Ago', activos: 32, completados: 15, retrasados: 4 },
  { month: 'Sep', activos: 35, completados: 18, retrasados: 3 },
  { month: 'Oct', activos: 38, completados: 22, retrasados: 2 },
  { month: 'Nov', activos: 42, completados: 25, retrasados: 2 },
]

const projectDistributionData = [
  { name: 'Activos', value: 42, color: '#2563eb' },
  { name: 'Completados', value: 25, color: '#10b981' },
  { name: 'Retrasados', value: 2, color: '#ef4444' },
  { name: 'En Pausa', value: 3, color: '#f59e0b' },
]

export default function Dashboard({ activeSection }) {
  // Dashboard Overview
  if (activeSection === 'dashboard') {
    return (
      <div className="dashboard">
        {/* Alerts Section */}
        <div style={{marginTop:20}}>
          <h3><MdNotifications style={{verticalAlign:'middle', marginRight:8}} /> Alertas Automáticas</h3>
          <AlertPanel alerts={mockAlerts} />
        </div>

        {/* Projects and Success Section - Side by side */}
        <div className="dual-section" style={{marginTop:20}}>
          <ProjectsAttention projects={mockProjectsAttention} />
          <SuccessCases cases={mockSuccessCases} />
        </div>
      </div>
    )
  }

  // Accounts Section - Account Balance Trend
  if (activeSection === 'accounts') {
    return (
      <div className="dashboard">
        <h2>Gestión de Proyectos</h2>
        
        <div className="panels" style={{marginTop:20}}>
          <section className="panel large">
            <h3>Tendencia de Balance de Proyectos</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={projectBalanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="activos" stackId="1" stroke="#2563eb" fill="#3b82f6" name="Activos" />
                <Area type="monotone" dataKey="completados" stackId="1" stroke="#10b981" fill="#34d399" name="Completados" />
                <Area type="monotone" dataKey="retrasados" stackId="1" stroke="#ef4444" fill="#f87171" name="Retrasados" />
              </AreaChart>
            </ResponsiveContainer>
          </section>

          <section className="panel small">
            <h3>Distribución por Estado</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {projectDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </section>
        </div>

        <div style={{marginTop:20}}>
          <h3>Proyectos que Requieren Atención</h3>
          <ProjectsAttention projects={mockProjectsAttention} />
        </div>
      </div>
    )
  }

  // Auto-Saver Section - Success Cases
  if (activeSection === 'auto-saver') {
    return (
      <div className="dashboard">
        <h2>Casos de Éxito del Mes</h2>
        
        <div style={{marginTop:20}}>
          <SuccessCases cases={mockSuccessCases} />
        </div>

        <div className="stats-grid" style={{marginTop:20}}>
          <StatCard icon={<MdCheckCircle />} label="Proyectos Exitosos" value="12" change="+20%" />
          <StatCard icon={<MdFlashOn />} label="Entregas a Tiempo" value="95%" change="+8%" />
          <StatCard icon={<MdBarChart />} label="Satisfacción Media" value="8.9/10" change="+5.0%" />
          <StatCard icon={<MdAttachMoney />} label="Ahorro Total" value="$45K" change="+15%" />
        </div>
      </div>
    )
  }

  // Cards Section - KPI Overview (Implementation)
  if (activeSection === 'cards') {
    return (
      <div className="dashboard">
        <h2>Indicadores de Implementación del Protocolo</h2>
        
        <div style={{marginTop:20}}>
          <KPISection />
        </div>
      </div>
    )
  }

  // Analytics Section - KPI Results with Trends
  if (activeSection === 'analytics') {
    return (
      <div className="dashboard">
        <h2>Análisis y Métricas</h2>

        <div style={{marginTop:20}}>
          <h3><MdNotifications style={{verticalAlign:'middle', marginRight:8}} /> Alertas Automáticas</h3>
          <AlertPanel alerts={mockAlerts} />
        </div>
        
        <div style={{marginTop:20}}>
          <KPISection />
        </div>
      </div>
    )
  }

  // Settings Section
  if (activeSection === 'settings') {
    return (
      <div className="dashboard">
        <h2>Configuración</h2>
        
        <div className="panel" style={{marginTop:20, padding:30}}>
          <h3>Preferencias del Dashboard</h3>
          <p style={{color:'var(--muted)', marginTop:10}}>
            Aquí puedes configurar las preferencias de visualización, notificaciones y exportación de reportes.
          </p>
          <div style={{marginTop:20}}>
            <button className="btn primary">Guardar Cambios</button>
          </div>
        </div>
      </div>
    )
  }

  // Default fallback
  return (
    <div className="dashboard">
      <h2>Sección: {activeSection}</h2>
    </div>
  )
}
