import React, { useState, useCallback } from 'react';
import { View } from '../types';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import WorkoutGenerator from './WorkoutGenerator';
import NutritionCorner from './NutritionCorner';
import { LogoIcon } from '../constants';

interface MainLayoutProps {
  user: { name: string };
  onLogout: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ user, onLogout }) => {
  const [currentView, setCurrentView] = useState<View>(View.Dashboard);

  const renderView = useCallback(() => {
    switch (currentView) {
      case View.Dashboard:
        return <Dashboard user={user} />;
      case View.WorkoutGenerator:
        return <WorkoutGenerator />;
      case View.Nutrition:
        return <NutritionCorner />;
      default:
        return <Dashboard user={user}/>;
    }
  }, [currentView, user]);

  return (
    <div className="flex h-screen">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        onLogout={onLogout} 
      />
      <main className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="p-4 sm:p-6 lg:p-8">
           <div className="flex items-center justify-between mb-8 lg:hidden">
              <div className="flex items-center gap-2 text-2xl font-bold text-white">
                <LogoIcon className="h-8 w-8 text-cyan-400" />
                GymGenius
              </div>
          </div>
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
