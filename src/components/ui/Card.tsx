import React from 'react';
import { cn } from './Button';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => {
    return (
        <div
            className={cn(
                'rounded-xl border border-gray-200 dark:border-purple-500/50 dark:border-2 bg-white dark:bg-gray-900 text-gray-950 dark:text-gray-50 shadow-sm transition-all duration-200 dark:shadow-[0_0_20px_-5px_rgba(168,85,247,0.3)]',
                className
            )}
            {...props}
        />
    );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => {
    return <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />;
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => {
    return <h3 className={cn('font-semibold leading-none tracking-tight', className)} {...props} />;
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => {
    return <div className={cn('p-6 pt-0', className)} {...props} />;
};
