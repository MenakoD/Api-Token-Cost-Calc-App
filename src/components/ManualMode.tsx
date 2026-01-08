import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Slider } from './ui/Slider';
import { pricingData } from '../data/pricing';
import { calculateCost, formatCurrency, formatNumber } from '../utils/calculator';
import { Info } from 'lucide-react';
import { Dashboard } from './Dashboard';

export const ManualMode: React.FC = () => {
    const [selectedModelId, setSelectedModelId] = useState(pricingData[0].id);
    const [dailyRequests, setDailyRequests] = useState(1000);
    const [avgInputTokens, setAvgInputTokens] = useState(500);
    const [avgOutputTokens, setAvgOutputTokens] = useState(200);

    const selectedModel = pricingData.find((m) => m.id === selectedModelId) || pricingData[0];
    const costResult = calculateCost(selectedModel, dailyRequests, avgInputTokens, avgOutputTokens);

    const modelOptions = pricingData.map((m) => ({
        label: `${m.provider} - ${m.name}`,
        value: m.id,
    }));

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Select
                            label="AI Model"
                            options={modelOptions}
                            value={selectedModelId}
                            onChange={(e) => setSelectedModelId(e.target.value)}
                        />

                        <div className="space-y-4">
                            <Slider
                                label="Daily API Requests"
                                valueDisplay={formatNumber(dailyRequests)}
                                min={100}
                                max={100000}
                                step={100}
                                value={dailyRequests}
                                onChange={(e) => setDailyRequests(Number(e.target.value))}
                            />
                            <Input
                                type="number"
                                value={dailyRequests}
                                onChange={(e) => setDailyRequests(Number(e.target.value))}
                                className="mt-2"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <Slider
                                    label="Avg. Input Tokens"
                                    valueDisplay={formatNumber(avgInputTokens)}
                                    min={10}
                                    max={selectedModel.maxContext || 128000}
                                    step={10}
                                    value={avgInputTokens}
                                    onChange={(e) => setAvgInputTokens(Number(e.target.value))}
                                />
                                <Input
                                    type="number"
                                    value={avgInputTokens}
                                    onChange={(e) => setAvgInputTokens(Number(e.target.value))}
                                />
                            </div>
                            <div className="space-y-4">
                                <Slider
                                    label="Avg. Output Tokens"
                                    valueDisplay={formatNumber(avgOutputTokens)}
                                    min={10}
                                    max={4096}
                                    step={10}
                                    value={avgOutputTokens}
                                    onChange={(e) => setAvgOutputTokens(Number(e.target.value))}
                                />
                                <Input
                                    type="number"
                                    value={avgOutputTokens}
                                    onChange={(e) => setAvgOutputTokens(Number(e.target.value))}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="bg-blue-600 text-white border-blue-500">
                    <CardHeader>
                        <CardTitle className="text-blue-100">Estimated Cost</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-blue-200 mb-1">Monthly Cost</p>
                                <p className="text-4xl font-bold">{formatCurrency(costResult.monthly)}</p>
                            </div>
                            <div className="pt-4 border-t border-blue-500/30">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-blue-200">Daily</span>
                                    <span className="font-medium">{formatCurrency(costResult.daily)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-blue-200">Yearly</span>
                                    <span className="font-medium">{formatCurrency(costResult.yearly)}</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">Usage Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                <Info className="h-4 w-4" />
                                <span className="text-sm">Total Tokens/Mo</span>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">{formatNumber(costResult.tokensMonthly)}</span>
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500">
                            Based on {formatNumber(dailyRequests * 30)} requests per month
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="col-span-full mt-8">
                <Dashboard
                    costResult={costResult}
                    dailyRequests={dailyRequests}
                    avgInputTokens={avgInputTokens}
                    avgOutputTokens={avgOutputTokens}
                    currentModelId={selectedModelId}
                />
            </div>
        </div>
    );
};
