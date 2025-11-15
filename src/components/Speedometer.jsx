import React from 'react'
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'

export default function Speedometer({ value, max = 100, status, size = 100, reverse = false }) {
  // Calcular el porcentaje del valor respecto al máximo
  let rawPercentage = Math.min(100, Math.max(0, (value / max) * 100))
  
  // Para métricas invertidas (menor es mejor), invertir visualmente
  let percentage = reverse ? 100 - rawPercentage : rawPercentage
  
  // Color basado en el status
  const getColor = () => {
    if (status === 'green') return '#10b981'
    if (status === 'yellow') return '#f59e0b'
    return '#ef4444'
  }
  
  // Datos para el gráfico - necesitamos mostrar el background y el valor
  const data = [
    {
      name: 'Background',
      value: 100,
      fill: '#f3f4f6',
    },
    {
      name: 'Value',
      value: percentage,
      fill: getColor(),
    },
  ]
  
  return (
    <div style={{ width: size, height: size * 0.7, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="70%"
          innerRadius="60%"
          outerRadius="100%"
          barSize={12}
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background
            dataKey="value"
            cornerRadius={10}
            fill="#8884d8"
          />
        </RadialBarChart>
      </ResponsiveContainer>
      
      {/* Texto central con el porcentaje */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: size * 0.18,
          fontWeight: 'bold',
          color: getColor(),
          textAlign: 'center',
        }}
      >
        {Math.round(percentage)}%
      </div>
    </div>
  )
}
