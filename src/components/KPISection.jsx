import React from 'react'
import Speedometer from './Speedometer'
import TrendChart from './TrendChart'

// Helper function to determine traffic light color
function getStatusColor(value, thresholds) {
  // thresholds = { green, yellow, red }
  // Can be function or object with min/max
  if (typeof thresholds === 'function') {
    return thresholds(value)
  }
  // Default: assume higher is better unless specified
  if (thresholds.reverse) {
    // Lower is better (e.g., days, costs)
    if (value <= thresholds.green) return 'green'
    if (value <= thresholds.yellow) return 'yellow'
    return 'red'
  } else {
    // Higher is better (e.g., adoption %, satisfaction)
    if (value >= thresholds.green) return 'green'
    if (value >= thresholds.yellow) return 'yellow'
    return 'red'
  }
}

const IMPLEMENTATION_KPIS = [
  {
    id: 'adopcion',
    title: 'Tasa de Adopción del Protocolo',
    meta: 'Mes5:70% • Mes6:85% • Mes7+:95%',
    freq: 'Mensual',
    owner: 'Planeación y Gestión de Proyectos',
    value: 92,
    unit: '%',
    thresholds: { green: 90, yellow: 65 },
  },
  {
    id: 'apr_fase1',
    title: 'Tiempo Promedio de Aprobación Fase 1',
    meta: '≤ 5 días hábiles',
    freq: 'Mensual',
    owner: 'Planeación y Gestión de Proyectos',
    value: 4.2,
    unit: ' días',
    thresholds: { green: 5, yellow: 8, reverse: true },
  },
  {
    id: 'jira_util',
    title: 'Nivel de Utilización de Jira',
    meta: '≥ 90% (semanal)',
    freq: 'Semanal',
    owner: 'TI',
    value: 88,
    unit: '%',
    thresholds: { green: 90, yellow: 75 },
  },
]

const RESULT_KPIS = [
  { 
    id: 'redu_retrasos', 
    title: 'Reducción de Retrasos en Proyectos', 
    meta: 'Meta: -30% al año', 
    freq: 'Trimestral / Anual', 
    owner: 'Planeación',
    value: 22,
    unit: '%',
    thresholds: { green: 30, yellow: 15 },
    trend: [
      { month: 'Ago', value: 15 },
      { month: 'Sep', value: 18 },
      { month: 'Oct', value: 20 },
      { month: 'Nov', value: 22 },
    ],
  },
  { 
    id: 'sobrecostos', 
    title: 'Índice de Sobrecostos (>10%)', 
    meta: '≤ 15% (trimestral)', 
    freq: 'Trimestral', 
    owner: 'Finanzas / Planeación',
    value: 18,
    unit: '%',
    thresholds: { green: 15, yellow: 25, reverse: true },
    trend: [
      { month: 'Ago', value: 25 },
      { month: 'Sep', value: 22 },
      { month: 'Oct', value: 20 },
      { month: 'Nov', value: 18 },
    ],
  },
  { 
    id: 'reprocesos', 
    title: 'Tasa de Reprocesos', 
    meta: '≤ 5% (mensual)', 
    freq: 'Mensual', 
    owner: 'Planeación',
    value: 4.1,
    unit: '%',
    thresholds: { green: 5, yellow: 10, reverse: true },
    trend: [
      { month: 'Ago', value: 7.2 },
      { month: 'Sep', value: 6.1 },
      { month: 'Oct', value: 5.3 },
      { month: 'Nov', value: 4.1 },
    ],
  },
  { 
    id: 'satisfaccion', 
    title: 'Satisfacción del Usuario con el Protocolo', 
    meta: '≥ 8.0 (escala 1-10)', 
    freq: 'Trimestral', 
    owner: 'RRHH',
    value: 8.3,
    unit: '/10',
    thresholds: { green: 8.0, yellow: 6.0 },
    trend: [
      { month: 'Ago', value: 7.5 },
      { month: 'Sep', value: 7.8 },
      { month: 'Oct', value: 8.1 },
      { month: 'Nov', value: 8.3 },
    ],
  },
  { 
    id: 'tiempo_riesgos', 
    title: 'Tiempo de Detección de Riesgos', 
    meta: '≤ 3 días', 
    freq: 'Mensual', 
    owner: 'Planeación',
    value: 2.8,
    unit: ' días',
    thresholds: { green: 3, yellow: 7, reverse: true },
    trend: [
      { month: 'Ago', value: 5.2 },
      { month: 'Sep', value: 4.1 },
      { month: 'Oct', value: 3.5 },
      { month: 'Nov', value: 2.8 },
    ],
  },
  { 
    id: 'roi', 
    title: 'ROI del Protocolo', 
    meta: 'Anual — objetivos por Financiero', 
    freq: 'Anual', 
    owner: 'Finanzas / Planeación',
    value: 285,
    unit: '%',
    thresholds: { green: 300, yellow: 150 },
    trend: [
      { month: 'Ago', value: 180 },
      { month: 'Sep', value: 220 },
      { month: 'Oct', value: 250 },
      { month: 'Nov', value: 285 },
    ],
  },
]

function KpiCard({ item, showTrend = false }) {
  const statusColor = getStatusColor(item.value, item.thresholds)
  
  const statusText = {
    green: '✓ Meta',
    yellow: '⚠ Moderado',
    red: '✕ Crítico'
  }
  
  // Calcular el máximo del velocímetro basado en los umbrales
  const calculateMax = () => {
    if (item.thresholds.reverse) {
      // Para métricas invertidas (menor es mejor):
      // El max debe ser el peor escenario (red zone), usar yellow como referencia
      // Multiplicar por 1.2 para dar espacio visual
      return item.thresholds.yellow * 1.2
    } else {
      // Para métricas normales, usar 100 si es porcentaje, o el umbral verde como referencia
      if (item.unit === '%' && item.thresholds.green <= 100) {
        return 100
      }
      // Para valores como ROI que pueden superar 100%, usar el valor actual o el verde, el que sea mayor
      return Math.max(item.value, item.thresholds.green) * 1.2
    }
  }
  
  const maxValue = calculateMax()
  
  return (
    <div className={`kpi-card status-${statusColor}`} key={item.id}>
      <div className="kpi-header">
        <div className="kpi-title">{item.title}</div>
        <div className={`kpi-indicator ${statusColor}`}>{statusText[statusColor]}</div>
      </div>
      <div className="kpi-body-with-gauge">
        <div className="kpi-gauge-section">
          <Speedometer 
            value={item.value} 
            max={maxValue} 
            status={statusColor} 
            size={100} 
            reverse={item.thresholds.reverse || false}
          />
        </div>
        <div className="kpi-info-section">
          <div className="kpi-value-row">
            <span className="kpi-value-large">{item.value}{item.unit}</span>
          </div>
          <div className="kpi-meta">Meta: <strong>{item.meta}</strong></div>
        </div>
      </div>
      {showTrend && item.trend && (
        <div className="kpi-trend-section">
          <TrendChart data={item.trend} label="Tendencia mensual" />
        </div>
      )}
      <div className="kpi-extra">Frecuencia: {item.freq} • Responsable: {item.owner}</div>
    </div>
  )
}

export default function KPISection() {
  return (
    <section className="kpi-section">
      <h3>Indicadores de Implementación</h3>
      <div className="kpi-grid">
        {IMPLEMENTATION_KPIS.map(k => <KpiCard item={k} key={k.id} showTrend={false} />)}
      </div>

      <h3 style={{marginTop:20}}>Indicadores de Resultados</h3>
      <div className="kpi-grid">
        {RESULT_KPIS.map(k => <KpiCard item={k} key={k.id} showTrend={true} />)}
      </div>
    </section>
  )
}
