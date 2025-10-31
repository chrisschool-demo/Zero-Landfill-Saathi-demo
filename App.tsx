
import React, { useState } from 'react';
import { UserRole } from './types';
import CitizenView from './components/CitizenView';
import CollectorView from './components/CollectorView';
import RecyclerDashboard from './components/RecyclerDashboard';
import AdminDashboard from './components/AdminDashboard';
import RoleSelector from './components/RoleSelector';
import { RecycleIcon } from './components/icons/RecycleIcon';
import ErrorBoundary from './components/ErrorBoundary';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.Citizen);
  const [userPoints, setUserPoints] = useState(150); // Start user with some points for demo

  const addPoints = (amount: number) => {
    setUserPoints(prevPoints => prevPoints + amount);
  };

  const renderView = () => {
    switch (role) {
      case UserRole.Citizen:
        return <CitizenView userPoints={userPoints} addPoints={addPoints} />;
      case UserRole.Collector:
        return <CollectorView />;
      case UserRole.Recycler:
        return <RecyclerDashboard />;
      case UserRole.Admin:
        return (
          <ErrorBoundary>
            <AdminDashboard />
          </ErrorBoundary>
        );
      default:
        return <CitizenView userPoints={userPoints} addPoints={addPoints} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <RecycleIcon className="h-8 w-8 text-brand-green" />
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              Zero-Landfill <span className="text-brand-green">Saathi</span>
            </h1>
          </div>
          <div className="text-xs text-gray-500">
             Viksit Bharat Buildathon Prototype
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6">
        <RoleSelector selectedRole={role} onSelectRole={setRole} />
        <div className="mt-6">
          {renderView()}
        </div>
      </main>
      
      <footer className="text-center py-4 mt-8 text-gray-500 text-sm">
        <p>&copy; 2024 Zero-Landfill Saathi. Towards a cleaner, prosperous India.</p>
      </footer>
    </div>
  );
};

export default App;