export interface PricingModel {
    id: string;
    name: string;
    provider: string;
    inputCostPer1k: number;
    outputCostPer1k: number;
    maxContext?: number;
}

export const pricingData: PricingModel[] = [
    // OpenAI
    {
        id: 'gpt-4o',
        name: 'GPT-4o',
        provider: 'OpenAI',
        inputCostPer1k: 0.005,
        outputCostPer1k: 0.015,
        maxContext: 128000,
    },
    {
        id: 'gpt-4o-mini',
        name: 'GPT-4o Mini',
        provider: 'OpenAI',
        inputCostPer1k: 0.00015,
        outputCostPer1k: 0.0006,
        maxContext: 128000,
    },
    {
        id: 'gpt-4-turbo',
        name: 'GPT-4 Turbo',
        provider: 'OpenAI',
        inputCostPer1k: 0.01,
        outputCostPer1k: 0.03,
        maxContext: 128000,
    },
    {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        provider: 'OpenAI',
        inputCostPer1k: 0.0005,
        outputCostPer1k: 0.0015,
        maxContext: 16385,
    },

    // Anthropic
    {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        provider: 'Anthropic',
        inputCostPer1k: 0.003,
        outputCostPer1k: 0.015,
        maxContext: 200000,
    },
    {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        provider: 'Anthropic',
        inputCostPer1k: 0.015,
        outputCostPer1k: 0.075,
        maxContext: 200000,
    },
    {
        id: 'claude-3-haiku',
        name: 'Claude 3 Haiku',
        provider: 'Anthropic',
        inputCostPer1k: 0.00025,
        outputCostPer1k: 0.00125,
        maxContext: 200000,
    },

    // Google
    {
        id: 'gemini-1.5-pro',
        name: 'Gemini 1.5 Pro',
        provider: 'Google',
        inputCostPer1k: 0.0035,
        outputCostPer1k: 0.0105, // Assuming < 128k context pricing for simplicity
        maxContext: 2000000,
    },
    {
        id: 'gemini-1.5-flash',
        name: 'Gemini 1.5 Flash',
        provider: 'Google',
        inputCostPer1k: 0.00035,
        outputCostPer1k: 0.00105,
        maxContext: 1000000,
    },

    // AWS Bedrock (Meta Llama 3)
    {
        id: 'llama-3-70b',
        name: 'Llama 3 70B (Bedrock)',
        provider: 'AWS',
        inputCostPer1k: 0.00265,
        outputCostPer1k: 0.0035,
        maxContext: 8000,
    },
    {
        id: 'llama-3-8b',
        name: 'Llama 3 8B (Bedrock)',
        provider: 'AWS',
        inputCostPer1k: 0.0004,
        outputCostPer1k: 0.0006,
        maxContext: 8000,
    },
];
