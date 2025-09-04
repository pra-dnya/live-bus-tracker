import React from 'react';
import { BusIcon, LogoutIcon, UserIcon, EditIcon } from './icons';
import { useAuth } from '../contexts/AuthContext';
import { useBusSelection } from '../contexts/BusSelectionContext';
import { UserRole } from '../types';

const Header: React.FC = () => {
  const { userRole, logout } = useAuth();
  const { editSelection, resetForLogout } = useBusSelection();

  const handleLogout = () => {
    logout();
    resetForLogout();
  };

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm text-white p-4 shadow-lg flex items-center justify-between border-b border-gray-700 fixed top-0 left-0 right-0 z-20">
      <div className="flex items-center">
        <BusIcon className="h-8 w-8 text-blue-400 mr-3" />
        <h1 className="text-xl md:text-2xl font-bold tracking-wider">Apex Institute of Technology</h1>
      </div>
      <div className="flex items-center space-x-4">
          { (userRole === UserRole.Student || userRole === UserRole.Parent) && (
              <button onClick={editSelection} className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 bg-gray-700/50 hover:bg-blue-500/50 rounded-full py-1 px-3">
                <EditIcon className="h-5 w-5"/>
                <span className="text-sm font-semibold">Edit Selection</span>
              </button>
          )}
          <div className="flex items-center space-x-2 bg-gray-700/50 px-3 py-1 rounded-full">
            <UserIcon className="h-5 w-5 text-gray-400" />
            <span className="font-semibold text-sm">{userRole}</span>
          </div>
          <button onClick={handleLogout} className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 bg-gray-700/50 hover:bg-red-500/50 rounded-full py-1 px-3">
            <LogoutIcon className="h-5 w-5"/>
            <span className="text-sm font-semibold">Logout</span>
          </button>
      </div>
    </header>
  );
};

export default Header;