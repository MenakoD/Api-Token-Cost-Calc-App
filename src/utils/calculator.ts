import type { PricingModel } from '../data/pricing';

export interface CostResult {
    daily: number;
    monthly: number;
    yearly: number;
    tokensDaily: number;
    tokensMonthly: number;
    tokensYearly: number;
}

export const calculateCost = (
    model: PricingModel,
    dailyRequests: number,
    avgInputTokens: number,
    avgOutputTokens: number
): CostResult => {
    const dailyInputTokens = dailyRequests * avgInputTokens;
    const dailyOutputTokens = dailyRequests * avgOutputTokens;
    const dailyTokens = dailyInputTokens + dailyOutputTokens;

    const dailyInputCost = (dailyInputTokens / 1000) * model.inputCostPer1k;
    const dailyOutputCost = (dailyOutputTokens / 1000) * model.outputCostPer1k;
    const dailyTotalCost = dailyInputCost + dailyOutputCost;

    return {
        daily: dailyTotalCost,
        monthly: dailyTotalCost * 30,
        yearly: dailyTotalCost * 365,
        tokensDaily: dailyTokens,
        tokensMonthly: dailyTokens * 30,
        tokensYearly: dailyTokens * 365,
    };
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(amount);
};

export const formatNumber = (num: number): string => {
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short',
    }).format(num);
};
