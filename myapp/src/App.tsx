import React, { useState } from 'react';
import Auth from './components/Auth';
import MainLayout from './components/MainLayout';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<{ name: string } | null>(null);

  const handleLogin = (name: string) => {
    setUser({ name });
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <div className="h-screen bg-slate-900 text-slate-50 antialiased">
      {isAuthenticated && user ? (
        <MainLayout user={user} onLogout={handleLogout} />
      ) : (
        <Auth onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
