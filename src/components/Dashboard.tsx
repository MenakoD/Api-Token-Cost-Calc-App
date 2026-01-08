import React from 'react';
import type { CostResult } from '../utils/calculator';
import { CostChart } from './charts/CostChart';
import { TokenChart } from './charts/TokenChart';
import { ComparisonTable } from './ComparisonTable';
import { Button } from './ui/Button';
import { Download } from 'lucide-react';
import { OptimizationTips } from './OptimizationTips';
import { AffiliateSection } from './AffiliateSection';

interface DashboardProps {
    costResult: CostResult;
    dailyRequests: number;
    avgInputTokens: number;
    avgOutputTokens: number;
    currentModelId: string;
}

export const Dashboard: React.FC<DashboardProps> = ({
    costResult,
    dailyRequests,
    avgInputTokens,
    avgOutputTokens,
    currentModelId,
}) => {
    const handleExport = () => {
        const csvContent = `data:text/csv;charset=utf-8,Metric,Value
Daily Cost,${costResult.daily}
Monthly Cost,${costResult.monthly}
Yearly Cost,${costResult.yearly}
Daily Tokens,${costResult.tokensDaily}
Monthly Tokens,${costResult.tokensMonthly}
Yearly Tokens,${costResult.tokensYearly}
`;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', 'cost_estimate.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Cost Analysis Dashboard</h2>
                <Button variant="outline" size="sm" onClick={handleExport}>
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CostChart costResult={costResult} />
                <TokenChart
                    inputTokens={costResult.tokensMonthly * (avgInputTokens / (avgInputTokens + avgOutputTokens))}
                    outputTokens={costResult.tokensMonthly * (avgOutputTokens / (avgInputTokens + avgOutputTokens))}
                />
            </div>

            <ComparisonTable
                dailyRequests={dailyRequests}
                avgInputTokens={avgInputTokens}
                avgOutputTokens={avgOutputTokens}
                currentModelId={currentModelId}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 h-full">
                    <OptimizationTips />
                </div>
                <div className="lg:col-span-1 h-full">
                    <AffiliateSection />
                </div>
            </div>
        </div>
    );
};
