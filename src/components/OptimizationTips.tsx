import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Lightbulb, Zap, Database, Archive } from 'lucide-react';

export const OptimizationTips: React.FC = () => {
    const tips = [
        {
            icon: <Zap className="h-5 w-5 text-yellow-500" />,
            title: 'Use Smaller Models',
            description: 'For simple tasks, switch to GPT-4o Mini or Haiku to save up to 90%.',
        },
        {
            icon: <Database className="h-5 w-5 text-blue-500" />,
            title: 'Cache Responses',
            description: 'Store common query results to avoid repetitive API calls.',
        },
        {
            icon: <Archive className="h-5 w-5 text-green-500" />,
            title: 'Batch Requests',
            description: 'Group multiple tasks into a single prompt to reduce overhead.',
        },
    ];

    return (
        <Card className="h-full bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-gray-900 border-indigo-100 dark:border-indigo-900/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-indigo-900 dark:text-indigo-100">
                    <Lightbulb className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    Optimization Tips
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {tips.map((tip, index) => (
                    <div key={index} className="flex gap-3 p-3 rounded-lg bg-white/60 dark:bg-gray-800/50 border border-indigo-50 dark:border-indigo-900/30">
                        <div className="mt-0.5">
                            {tip.icon}
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm">{tip.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{tip.description}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};
