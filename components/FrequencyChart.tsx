
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FrequencyData } from '../types';

interface FrequencyChartProps {
    data: FrequencyData[];
}

// Generates a color from blue (cold) to red (hot) based on value
const getColor = (value: number, min: number, max: number) => {
    if (max === min) return '#34d399'; // A neutral green if all values are the same
    const percentage = (value - min) / (max - min);
    
    // HSL color interpolation: from blue (240) to red (0)
    const hue = 240 - (percentage * 240);
    return `hsl(${hue}, 80%, 60%)`;
};


const FrequencyChart: React.FC<FrequencyChartProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-full text-gray-500">Loading chart data...</div>;
    }

    const counts = data.map(d => d.count);
    const minCount = Math.min(...counts);
    const maxCount = Math.max(...counts);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                <XAxis dataKey="number" stroke="#a0aec0" tick={{ fontSize: 12 }} />
                <YAxis stroke="#a0aec0" />
                <Tooltip
                    cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
                    contentStyle={{
                        backgroundColor: '#1f2937',
                        borderColor: '#4a5568',
                        borderRadius: '0.5rem',
                    }}
                    labelStyle={{ color: '#cbd5e0' }}
                />
                <Bar dataKey="count" name="Frequency" fill="#8884d8">
                    {data.map((entry) => (
                        <Cell key={`cell-${entry.number}`} fill={getColor(entry.count, minCount, maxCount)} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default FrequencyChart;
