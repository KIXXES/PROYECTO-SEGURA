import React, { useState, useEffect } from 'react';
import type { ToastNotification } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationIcon } from './icons/ExclamationIcon';

interface ToastProps extends ToastNotification {
  onClose: (id: string) => void;
}

const toastConfig = {
  success: {
    icon: <CheckCircleIcon />,
    bg: 'bg-green-500',
    progress: 'bg-green-200',
  },
  warning: {
    icon: <ExclamationIcon />,
    bg: 'bg-orange-500',
    progress: 'bg-orange-200',
  },
  danger: {
    icon: <ExclamationIcon />,
    bg: 'bg-red-500',
    progress: 'bg-red-200',
  },
  info: {
    icon: <ExclamationIcon />,
    bg: 'bg-blue-500',
    progress: 'bg-blue-200',
  },
};

const Toast: React.FC<ToastProps> = ({ id, type, title, message, onClose }) => {
  const [exiting, setExiting] = useState(false);
  const config = toastConfig[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onClose(id), 300); 
    }, 5000);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const handleClose = () => {
    setExiting(true);
    setTimeout(() => onClose(id), 300);
  };

  return (
    <div
      className={`relative w-full rounded-lg shadow-lg overflow-hidden transition-all duration-300 transform ${exiting ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'} animate-slide-in`}
    >
      <div className={`absolute bottom-0 left-0 h-1 ${config.progress} animate-progress`}></div>
      <div className={`flex items-start p-4 ${config.bg}`}>
        <div className="flex-shrink-0 text-white">
          {config.icon}
        </div>
        <div className="ml-3 flex-1">
          <p className="text-sm font-semibold text-white">{title}</p>
          <p className="mt-1 text-sm text-white opacity-90">{message}</p>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button
            onClick={handleClose}
            className="inline-flex rounded-md text-white opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
          >
            <span className="sr-only">Close</span>
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
       <style>
        {`
          @keyframes slide-in {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          .animate-slide-in {
            animation: slide-in 0.3s ease-out forwards;
          }
          @keyframes progress {
            from { width: 100%; }
            to { width: 0%; }
          }
          .animate-progress {
            animation: progress 5s linear forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Toast;