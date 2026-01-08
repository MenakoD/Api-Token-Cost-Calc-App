import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { pricingData } from '../data/pricing';
import { calculateCost, formatCurrency } from '../utils/calculator';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface ComparisonTableProps {
    dailyRequests: number;
    avgInputTokens: number;
    avgOutputTokens: number;
    currentModelId: string;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
    dailyRequests,
    avgInputTokens,
    avgOutputTokens,
    currentModelId,
}) => {
    const currentModel = pricingData.find((m) => m.id === currentModelId);
    const currentCost = currentModel
        ? calculateCost(currentModel, dailyRequests, avgInputTokens, avgOutputTokens).monthly
        : 0;

    const comparisons = pricingData
        .filter((m) => m.id !== currentModelId)
        .map((model) => {
            const cost = calculateCost(model, dailyRequests, avgInputTokens, avgOutputTokens).monthly;
            const savings = currentCost - cost;
            const savingsPercent = (savings / currentCost) * 100;
            return { ...model, cost, savings, savingsPercent };
        })
        .sort((a, b) => a.cost - b.cost)
        .slice(0, 5);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Model Comparison</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                            <tr>
                                <th className="px-6 py-3 rounded-l-lg">Model</th>
                                <th className="px-6 py-3">Monthly Cost</th>
                                <th className="px-6 py-3 rounded-r-lg">Potential Savings</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisons.map((model) => (
                                <tr key={model.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                        {model.provider} {model.name}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                        {formatCurrency(model.cost)}
                                    </td>
                                    <td className="px-6 py-4">
                                        {model.savings > 0 ? (
                                            <div className="flex items-center text-green-600 dark:text-green-400 font-medium">
                                                <ArrowDown className="h-4 w-4 mr-1" />
                                                {formatCurrency(model.savings)} ({model.savingsPercent.toFixed(0)}%)
                                            </div>
                                        ) : (
                                            <div className="flex items-center text-gray-400 dark:text-gray-500">
                                                <ArrowRight className="h-4 w-4 mr-1" />
                                                More expensive
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
};
