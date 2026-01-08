import React from 'react';
import { cn } from './Button';

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    valueDisplay?: string | number;
}

export const Slider: React.FC<SliderProps> = ({ className, label, valueDisplay, ...props }) => {
    return (
        <div className="w-full space-y-2">
            <div className="flex justify-between items-center">
                {label && (
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {label}
                    </label>
                )}
                {valueDisplay !== undefined && (
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {valueDisplay}
                    </span>
                )}
            </div>
            <input
                type="range"
                className={cn(
                    'w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-600',
                    className
                )}
                {...props}
            />
        </div>
    );
};
