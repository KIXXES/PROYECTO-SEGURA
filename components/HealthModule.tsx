import React from 'react';
import Card from './Card';
import { mockMedications, mockAppointments, mockSymptomLogs } from '../data/mockData';

const HealthModule: React.FC = () => {

  const schedule = [
    ...mockMedications.map(m => ({ ...m, type: 'med' })),
    ...mockAppointments.map(a => ({ ...a, name: a.specialist, time: a.time, type: 'appt' }))
  ].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Módulo de Gestión de Salud (MÉDICO)</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Agenda del Día">
            <div className="space-y-3">
              {schedule.map((item) => (
                <div key={item.id} className={`flex items-center space-x-4 p-3 rounded-lg ${item.type === 'med' ? 'bg-blue-50 dark:bg-blue-900/50' : 'bg-indigo-50 dark:bg-indigo-900/50'}`}>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${item.type === 'med' ? 'bg-blue-100 dark:bg-blue-900' : 'bg-indigo-100 dark:bg-indigo-900'}`}>
                    <i data-lucide={item.type === 'med' ? 'pilcrow' : 'stethoscope'} className={`w-5 h-5 ${item.type === 'med' ? 'text-blue-600 dark:text-blue-300' : 'text-indigo-600 dark:text-indigo-300'}`}></i>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{item.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {item.type === 'med' ? `Dosis: ${(item as any).dose}` : `Motivo: ${(item as any).reason}`} - {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
              + Añadir a la Agenda
            </button>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card title="Diario de Síntomas">
            <div className="space-y-3">
              {mockSymptomLogs.map((log) => (
                 <div key={log.id} className="p-3 bg-amber-50 dark:bg-amber-900/50 rounded-lg">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold text-amber-900 dark:text-amber-200">{log.symptom}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{log.timestamp}</p>
                        </div>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${log.severity === 'Alta' ? 'bg-red-200 text-red-800' : log.severity === 'Media' ? 'bg-amber-200 text-amber-800' : 'bg-green-200 text-green-800'}`}>
                            {log.severity}
                        </span>
                    </div>
                </div>
              ))}
            </div>
             <button className="mt-4 w-full bg-amber-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-amber-600 transition-colors">
              + Anotar Síntoma
            </button>
          </Card>
          <Card title="Ficha Médica de Emergencia">
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li><strong>Grupo Sanguíneo:</strong> O+</li>
                <li><strong>Alergias:</strong> Penicilina, Nueces</li>
                <li><strong>Condiciones:</strong> Asma Leve</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HealthModule;