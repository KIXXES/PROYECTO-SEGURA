import React, { useEffect, useRef } from 'react';
import Card from './Card';
import { BatteryIcon } from './icons/BatteryIcon';
import type { ToastNotification, Child, AlertModalInfo } from '../types';
import audioService from '../services/audioService';

declare const lucide: any;

interface SimulationControls {
    handleLeaveZone: () => void;
    handleDanger: () => void;
    handleReset: () => void;
}

interface LocationModuleProps {
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  showModal: (info: Omit<AlertModalInfo, 'isOpen'>) => void;
  childData: Child;
  micStatus: string;
  simulationControls: SimulationControls;
}

const LocationModule: React.FC<LocationModuleProps> = ({ addToast, showModal, childData, micStatus, simulationControls }) => {
    const { position, heartRate, device } = childData;
    const lastPositionRef = useRef(position);

    useEffect(() => {
        const dist = Math.sqrt(Math.pow(position.top - 50, 2) + Math.pow(position.left - 50, 2));
        const isOutsideSafeZone = dist > 30;

        const lastDist = Math.sqrt(Math.pow(lastPositionRef.current.top - 50, 2) + Math.pow(lastPositionRef.current.left - 50, 2));
        const wasOutsideSafeZone = lastDist > 30;

        if (isOutsideSafeZone && !wasOutsideSafeZone) {
            audioService.playWarningSound();
            addToast({
                type: 'warning',
                title: 'Alerta de Geocerca',
                message: `${childData.name} ha salido de la zona segura designada.`,
            });
        }
        lastPositionRef.current = position;
    }, [position, addToast, childData.name]);

    const getStatusInfo = () => {
        const dist = Math.sqrt(Math.pow(position.top - 50, 2) + Math.pow(position.left - 50, 2));
        const isOutsideSafeZone = dist > 30;

        if (heartRate > 115 && micStatus === 'Ruido Fuerte') {
            return { text: 'Peligro Potencial', color: 'text-red-500', icon: 'siren' };
        }
        if (isOutsideSafeZone) {
            return { text: 'Fuera de Zona Segura', color: 'text-orange-500', icon: 'alert-triangle' };
        }
        return { text: 'Seguro', color: 'text-green-500', icon: 'shield-check' };
    };

    const status = getStatusInfo();
    
    useEffect(() => {
        if (lucide) {
            lucide.createIcons();
        }
    });

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Seguridad y Localización</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2">
                    <Card title="Ubicación en Tiempo Real" icon={<i data-lucide="map-pin" />}>
                        <div className="relative w-full aspect-video bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden border-2 border-slate-300 dark:border-slate-600">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border-2 border-dashed border-green-500 rounded-full bg-green-500/10">
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-200 dark:bg-slate-700 px-2 text-xs text-green-600 dark:text-green-400 font-semibold rounded">Zona Segura</span>
                            </div>
                            <div
                                className="absolute transition-all duration-1000 ease-in-out"
                                style={{ top: `${position.top}%`, left: `${position.left}%` }}
                            >
                               <div className="relative group">
                                    <img src={childData.avatarUrl} alt={childData.name} className="w-10 h-10 rounded-full border-4 border-blue-500 shadow-lg -translate-x-1/2 -translate-y-1/2" />
                                    <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {childData.name}
                                    </span>
                                </div>
                            </div>
                             <div className="absolute bottom-2 left-2 bg-white/70 dark:bg-slate-800/70 p-2 rounded-lg text-xs">
                                <p className="font-semibold text-slate-700 dark:text-slate-200">{childData.location.address}</p>
                            </div>
                        </div>
                    </Card>
                </div>
                
                <div className="space-y-6">
                    <Card title="Estado General" icon={<i data-lucide={status.icon} className={status.color} />}>
                         <div className="text-center">
                            <p className={`text-2xl font-bold ${status.color}`}>{status.text}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Última actualización: Ahora</p>
                        </div>
                    </Card>

                    <Card title="Biometría y Sonido" icon={<i data-lucide="waveform" />}>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-slate-600 dark:text-slate-300">Ritmo Cardíaco</span>
                                <span className="font-bold text-red-500">{heartRate} BPM</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-slate-600 dark:text-slate-300">Micrófono</span>
                                <span className="font-semibold text-blue-500">{micStatus}</span>
                            </div>
                        </div>
                    </Card>

                    <Card title="Dispositivo" icon={<i data-lucide="smartphone" />}>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-slate-600 dark:text-slate-300">Batería</span>
                                <div className="flex items-center space-x-2">
                                    <BatteryIcon level={device.battery} />
                                    <span>{device.battery}%</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-slate-600 dark:text-slate-300">Conexión</span>
                                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${device.connectivity === 'online' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                                    {device.connectivity === 'online' ? 'En Línea' : 'Sin Conexión'}
                                </span>
                            </div>
                        </div>
                    </Card>
                    
                    <Card title="Controles de Simulación">
                        <div className="flex flex-col space-y-2">
                            <button onClick={simulationControls.handleLeaveZone} className="w-full text-sm bg-orange-500 text-white font-semibold py-2 px-3 rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2">
                                <i data-lucide="move-diagonal" className="w-4 h-4"></i>
                                <span>Salir de Zona Segura</span>
                            </button>
                             <button onClick={simulationControls.handleDanger} className="w-full text-sm bg-red-500 text-white font-semibold py-2 px-3 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center space-x-2">
                                <i data-lucide="siren" className="w-4 h-4"></i>
                                <span>Simular Peligro</span>
                            </button>
                             <button onClick={simulationControls.handleReset} className="w-full text-sm bg-green-500 text-white font-semibold py-2 px-3 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2">
                                <i data-lucide="shield-check" className="w-4 h-4"></i>
                                <span>Restablecer a Normal</span>
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default LocationModule;