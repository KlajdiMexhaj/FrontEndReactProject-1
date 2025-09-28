import React, { useState } from 'react';
import Sidebar from "./components/Sidebar";
import { View } from "./types";


function App(){
  const [currentView, setCurrentView] = useState<View>(View.Home);

  const handleLogout = () => {
    console.log("User logged out");
  };
  return (
    <div>
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onLogout={handleLogout}
      />
    </div>
  );
};

export default App;
