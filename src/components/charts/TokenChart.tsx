import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

interface TokenChartProps {
    inputTokens: number;
    outputTokens: number;
}

export const TokenChart: React.FC<TokenChartProps> = ({ inputTokens, outputTokens }) => {
    const data = [
        { name: 'Input Tokens', value: inputTokens },
        { name: 'Output Tokens', value: outputTokens },
    ];

    const COLORS = ['#3b82f6', '#10b981'];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Token Distribution</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((_entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => value.toLocaleString()} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};
