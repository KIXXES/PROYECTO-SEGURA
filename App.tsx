import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import LocationModule from './components/LocationModule';
import HealthModule from './components/HealthModule';
import PhysiologyModule from './components/PhysiologyModule';
import Toast from './components/Toast';
import AlertModal from './components/AlertModal';
import { mockChild } from './data/mockData';
import type { ViewType, ToastNotification, AlertModalInfo, Child } from './types';
import audioService from './services/audioService';

declare const lucide: any;

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('location');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [childData, setChildData] = useState<Child>(mockChild);
  const [micStatus, setMicStatus] = useState<'Calma' | 'Hablando' | 'Ruido Fuerte'>('Calma');
  const [lastDangerAlertTime, setLastDangerAlertTime] = useState(0);
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const [modalInfo, setModalInfo] = useState<AlertModalInfo>({
    isOpen: false,
    title: '',
    message: '',
    icon: 'alert-triangle',
    color: 'red',
  });

  const addToast = (toast: Omit<ToastNotification, 'id'>) => {
    const id = Date.now().toString();
    setToasts(prevToasts => [...prevToasts, { ...toast, id }]);
  };

  const removeToast = (id: string) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };
  
  const showModal = useCallback((info: Omit<AlertModalInfo, 'isOpen'>) => {
    setModalInfo({ ...info, isOpen: true });
  }, []);

  const closeModal = () => {
    setModalInfo(prev => ({ ...prev, isOpen: false }));
    audioService.stopDangerSound();
  };
  
  // Simulation Logic
  useEffect(() => {
    const simulationInterval = setInterval(() => {
      // Simulate Movement
      setChildData(prev => {
        let newLeft = prev.position.left + (Math.random() - 0.5) * 3;
        let newTop = prev.position.top + (Math.random() - 0.5) * 3;
        return {
          ...prev,
          position: {
            left: Math.max(0, Math.min(100, newLeft)),
            top: Math.max(0, Math.min(100, newTop)),
          }
        };
      });

      // Simulate Heart Rate
      setChildData(prev => {
        const change = (Math.random() - 0.5) * 5;
        const newHr = prev.heartRate + change;
        return {
          ...prev,
          heartRate: Math.round(Math.max(60, Math.min(120, newHr)))
        };
      });

      // Simulate Mic
      const rand = Math.random();
      if (rand < 0.6) setMicStatus('Calma');
      else if (rand < 0.9) setMicStatus('Hablando');
      else setMicStatus('Ruido Fuerte');

    }, 2000);

    return () => clearInterval(simulationInterval);
  }, []);

  // AI Analysis Logic
  useEffect(() => {
    const analysisInterval = setInterval(() => {
      const { heartRate, position } = childData;
      const dist = Math.sqrt(Math.pow(position.top - 50, 2) + Math.pow(position.left - 50, 2));
      const isOutsideSafeZone = dist > 30; // Safe zone radius is 30
      
      const now = Date.now();
      if (now - lastDangerAlertTime < 20000) return;

      if (heartRate > 115 && micStatus === 'Ruido Fuerte') {
        audioService.playDangerSound();
        showModal({
            title: '¡Alerta de Peligro!',
            message: `${childData.name} podría estar en problemas. Se detectó un ritmo cardíaco muy alto y un ruido fuerte.`,
            icon: 'siren',
            color: 'red'
        });
        setLastDangerAlertTime(now);
      } else if (isOutsideSafeZone && (now - lastDangerAlertTime > 10000)) { // Add a small delay to avoid spamming
         // This is handled in LocationModule to show a Toast, a Modal is too intrusive for every exit.
      }
    }, 1000);
    return () => clearInterval(analysisInterval);
  }, [childData, micStatus, showModal, lastDangerAlertTime]);

  useEffect(() => {
    if (lucide) {
      lucide.createIcons();
    }
  }, [currentView, modalInfo]);

  // Simulation Controls
  const handleLeaveZone = () => {
      const angle = Math.random() * 2 * Math.PI;
      const distance = 35; // Just outside radius of 30
      setChildData(prev => ({
        ...prev,
        position: {
          top: 50 + distance * Math.sin(angle),
          left: 50 + distance * Math.cos(angle),
        }
      }));
      showModal({ title: 'Simulación Manual', message: 'Se ha simulado que el niño ha salido de la zona segura.', icon: 'move-diagonal', color: 'orange' });
  };
  const handleDanger = () => {
    audioService.playDangerSound();
    setChildData(prev => ({ ...prev, heartRate: 125 }));
    setMicStatus('Ruido Fuerte');
  };
  const handleReset = () => {
    setChildData(prev => ({
      ...prev,
      position: { top: 50, left: 50 },
      heartRate: 85,
    }));
    setMicStatus('Calma');
    showModal({ title: 'Simulación Manual', message: 'El estado del niño se ha restablecido a normal y seguro.', icon: 'shield-check', color: 'green' });
  };


  const renderView = () => {
    const simulationControls = { handleLeaveZone, handleDanger, handleReset };
    switch (currentView) {
      case 'location':
        return <LocationModule addToast={addToast} showModal={showModal} childData={childData} micStatus={micStatus} simulationControls={simulationControls} />;
      case 'health':
        return <HealthModule />;
      case 'physiology':
        return <PhysiologyModule childData={childData} theme={theme} />;
      default:
        return <LocationModule addToast={addToast} showModal={showModal} childData={childData} micStatus={micStatus} simulationControls={simulationControls} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900 font-sans transition-colors duration-300">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>
      
      <AlertModal {...modalInfo} onClose={closeModal} />

      <div className="fixed top-4 right-4 z-[60] w-full max-w-xs space-y-3">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            type={toast.type}
            title={toast.title}
            message={toast.message}
            onClose={removeToast}
          />
        ))}
      </div>
    </div>
  );
};

export default App;