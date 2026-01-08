import React from 'react';
import { Calculator, Globe } from 'lucide-react';
import { cn } from './ui/Button';

interface ModeSelectorProps {
    mode: 'manual' | 'scan';
    setMode: (mode: 'manual' | 'scan') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, setMode }) => {
    return (
        <div className="flex justify-center mb-8">
            <div className="bg-gray-100 p-1 rounded-xl inline-flex">
                <button
                    onClick={() => setMode('manual')}
                    className={cn(
                        'flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all',
                        mode === 'manual'
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                    )}
                >
                    <Calculator className="h-4 w-4" />
                    Manual Estimate
                </button>
                <button
                    onClick={() => setMode('scan')}
                    className={cn(
                        'flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all',
                        mode === 'scan'
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                    )}
                >
                    <Globe className="h-4 w-4" />
                    Web App Scan
                </button>
            </div>
        </div>
    );
};
