import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Card from './Card';
import { mockActivityData, mockMoodLogs } from '../data/mockData';
import type { Child, PhysiologicalDataPoint } from '../types';

interface PhysiologyModuleProps {
    childData: Child;
    theme: 'light' | 'dark';
}

const initialRoutines = [
    { title: 'Dormir 8 horas', completed: true },
    { title: 'Hora de estudio', completed: true },
    { title: 'Limitar pantalla a 1h', completed: false },
];

const PhysiologyModule: React.FC<PhysiologyModuleProps> = ({ childData, theme }) => {
    const [heartRateHistory, setHeartRateHistory] = useState<PhysiologicalDataPoint[]>([]);
    const [routines, setRoutines] = useState(initialRoutines);

    useEffect(() => {
        setHeartRateHistory(prev => {
            const now = new Date();
            const newPoint = { time: now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), value: childData.heartRate };
            const newHistory = [...prev, newPoint];
            // Mantener solo los últimos 20 puntos de datos para que el gráfico no se sature
            return newHistory.length > 20 ? newHistory.slice(1) : newHistory;
        });
    }, [childData.heartRate]);

    const handleRoutineToggle = (index: number) => {
        setRoutines(prev => prev.map((r, i) => i === index ? { ...r, completed: !r.completed } : r));
    };

    const isDark = theme === 'dark';
    const axisColor = isDark ? '#94a3b8' : '#64748b';
    const gridColor = isDark ? '#334155' : '#e0e0e0';
    const tooltipStyle = {
        backgroundColor: isDark ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.8)',
        color: isDark ? '#f1f5f9' : '#334155',
        borderRadius: '0.5rem',
        borderColor: isDark ? '#334155' : '#e0e0e0',
    };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Monitoreo Fisiológico y Rutinas</h1>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card title="Monitor Cardíaco en Tiempo Real" icon={<i data-lucide="heart-pulse" className="text-red-500"/>}>
            <div className="text-center mb-4">
                <span className="text-6xl font-bold text-red-500">{childData.heartRate}</span>
                <span className="text-xl text-gray-600 dark:text-slate-400 ml-2">BPM</span>
            </div>
            <div className="w-full h-64">
                <ResponsiveContainer>
                    <LineChart data={heartRateHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                        <XAxis dataKey="time" stroke={axisColor} fontSize={12} />
                        <YAxis stroke={axisColor} domain={['dataMin - 10', 'dataMax + 10']} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line type="monotone" dataKey="value" name="FC" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>

        <Card title="Datos de Actividad (Pasos/Día)" icon={<i data-lucide="footprints"/>}>
          <div className="w-full h-80">
            <ResponsiveContainer>
                <BarChart data={mockActivityData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="time" stroke={axisColor} />
                    <YAxis stroke={axisColor} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="value" name="Pasos" fill="#3b82f6" />
                </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Rutinas Diarias" icon={<i data-lucide="clipboard-check" />}>
            <div className="space-y-3">
                 {routines.map((routine, index) => (
                    <label key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg cursor-pointer">
                        <span className={`${routine.completed ? 'line-through text-gray-400 dark:text-slate-500' : 'font-medium text-slate-800 dark:text-slate-200'}`}>
                            {routine.title}
                        </span>
                        <input type="checkbox" checked={routine.completed} onChange={() => handleRoutineToggle(index)} className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                    </label>
                 ))}
            </div>
        </Card>

        <Card title="Historial de Estado de Ánimo" icon={<i data-lucide="smile" />}>
            <div className="space-y-3">
                {mockMoodLogs.map(log => (
                    <div key={log.id} className="flex items-center space-x-4 p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <span className="text-4xl">{log.mood}</span>
                        <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-200">{log.label}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{log.timestamp}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
      </div>
    </div>
  );
};

export default PhysiologyModule;