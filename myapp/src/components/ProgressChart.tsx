
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Mon', workouts: 1 },
  { name: 'Tue', workouts: 0 },
  { name: 'Wed', workouts: 1 },
  { name: 'Thu', workouts: 0 },
  { name: 'Fri', workouts: 1 },
  { name: 'Sat', workouts: 0 },
  { name: 'Sun', workouts: 0 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-700 p-3 rounded-lg border border-slate-600">
          <p className="label text-white font-bold">{`${label}`}</p>
          <p className="intro text-cyan-300">{`Workouts: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };
  

const ProgressChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: -10,
          bottom: 5,
        }}
        barSize={30}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
        <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} allowDecimals={false}/>
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(71, 85, 105, 0.5)' }} />
        <Bar dataKey="workouts" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.workouts > 0 ? '#22d3ee' : '#475569'} />
            ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ProgressChart;
