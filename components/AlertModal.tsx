import React, { useEffect } from 'react';
import type { AlertModalInfo } from '../types';

declare const lucide: any;

interface AlertModalProps extends AlertModalInfo {
    onClose: () => void;
}

const colorConfig = {
    red: { bg: 'bg-red-100 dark:bg-red-900/50', text: 'text-red-600 dark:text-red-300' },
    yellow: { bg: 'bg-yellow-100 dark:bg-yellow-900/50', text: 'text-yellow-600 dark:text-yellow-300' },
    green: { bg: 'bg-green-100 dark:bg-green-900/50', text: 'text-green-600 dark:text-green-300' },
    blue: { bg: 'bg-blue-100 dark:bg-blue-900/50', text: 'text-blue-600 dark:text-blue-300' },
    orange: { bg: 'bg-orange-100 dark:bg-orange-900/50', text: 'text-orange-600 dark:text-orange-300' },
};

const AlertModal: React.FC<AlertModalProps> = ({ isOpen, title, message, icon, color, onClose }) => {
    
    useEffect(() => {
        if (isOpen && lucide) {
            lucide.createIcons();
        }
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }

    const colors = colorConfig[color] || colorConfig.red;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 transition-opacity duration-300"
             onClick={onClose}
        >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-6 sm:p-8 max-w-sm w-full text-center transform scale-100 transition-transform duration-300"
                 onClick={e => e.stopPropagation()}
            >
                <div className={`mx-auto flex items-center justify-center h-20 w-20 rounded-full mb-6 ${colors.bg}`}>
                    <i data-lucide={icon} className={`h-10 w-10 ${colors.text}`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-slate-100">{title}</h3>
                <p className="text-gray-600 dark:text-slate-400 my-4">{message}</p>
                <button onClick={onClose} className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                    Entendido
                </button>
            </div>
        </div>
    );
};

export default AlertModal;