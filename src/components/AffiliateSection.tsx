import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { ExternalLink, Sparkles } from 'lucide-react';

export const AffiliateSection: React.FC = () => {
    const tools = [
        { name: 'OpenAI API', link: 'https://openai.com/api/', description: 'Get started with GPT-4' },
        { name: 'Anthropic Console', link: 'https://console.anthropic.com/', description: 'Build with Claude 3' },
        { name: 'Vercel', link: 'https://vercel.com', description: 'Deploy your AI apps' },
        { name: 'Supabase', link: 'https://supabase.com', description: 'Open source Firebase alternative' },
    ];

    return (
        <Card className="h-full bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-gray-900 border-purple-100 dark:border-purple-900/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-900 dark:text-purple-100">
                    <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    Recommended Tools
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {tools.map((tool, index) => (
                    <a
                        key={index}
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-lg bg-white/60 dark:bg-gray-800/50 border border-purple-50 dark:border-purple-900/30 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group"
                    >
                        <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                                {tool.name}
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{tool.description}</p>
                        </div>
                        <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-500 transition-colors" />
                    </a>
                ))}
            </CardContent>
        </Card>
    );
};
