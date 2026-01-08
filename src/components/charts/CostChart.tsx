import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { formatCurrency, type CostResult } from '../../utils/calculator';

interface CostChartProps {
    costResult: CostResult;
}

export const CostChart: React.FC<CostChartProps> = ({ costResult }) => {
    const data = [
        { name: 'Daily', cost: costResult.daily },
        { name: 'Monthly', cost: costResult.monthly },
        { name: 'Yearly', cost: costResult.yearly },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Cost Projection</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(value) => `$${value}`}
                            />
                            <Tooltip
                                formatter={(value: number) => formatCurrency(value)}
                                cursor={{ fill: 'transparent' }}
                            />
                            <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                                {data.map((_entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 1 ? '#2563eb' : '#93c5fd'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};
