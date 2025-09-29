import React from 'react';
import Card from './ui/Card';
import ProgressChart from './ProgressChart';
import { DumbbellIcon } from '../constants';

interface DashboardProps {
    user: { name: string };
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType }> = ({ title, value, icon: Icon }) => (
    <Card className="flex items-center gap-4">
        <div className="bg-slate-700 p-3 rounded-full">
            <Icon className="h-6 w-6 text-cyan-400" />
        </div>
        <div>
            <p className="text-slate-400 text-sm">{title}</p>
            <p className="text-white text-2xl font-bold">{value}</p>
        </div>
    </Card>
);

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
    return (
        <div className="space-y-8 animate-in fade-in-0 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white">Welcome back, {user.name}!</h1>
                <p className="text-slate-400 mt-1">Here's your weekly fitness snapshot. Keep crushing it!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Workouts This Week" value="3" icon={DumbbellIcon} />
                <StatCard title="Calories Burned (Est.)" value="1,250" icon={() => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.287 8.287 0 0 0 3-2.553Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214C14.252 5.424 13.158 5.685 12 6a8.25 8.25 0 0 0-4.502 12.155A8.25 8.25 0 0 1 12 21a8.25 8.25 0 0 1 6.038-7.047 8.287 8.287 0 0 0-3-2.553Z" /></svg>} />
                <StatCard title="Active Streak" value="12 Days" icon={() => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></svg>} />
            </div>

            <Card>
                <h2 className="text-xl font-bold text-white mb-1">Workout Consistency</h2>
                <p className="text-slate-400 mb-6">Track your completed workouts for the last 7 days.</p>
                <div className="h-80 w-full">
                    <ProgressChart />
                </div>
            </Card>

            <Card className="bg-gradient-to-r from-cyan-500 to-blue-600 border-none">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Ready for a new challenge?</h2>
                        <p className="text-cyan-100 mt-1">Let GymGenius AI craft your next perfect workout plan.</p>
                    </div>
                    <button className="bg-white text-cyan-600 font-bold py-3 px-6 rounded-lg whitespace-nowrap hover:bg-cyan-50 transition-transform hover:scale-105">
                        Generate a New Workout
                    </button>
                </div>
            </Card>

        </div>
    );
};

export default Dashboard;
