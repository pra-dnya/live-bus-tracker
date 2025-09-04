
import React from 'react';
import { LoadScript } from '@react-google-maps/api';
import { useAuth } from './contexts/AuthContext';
import { useBusSelection } from './contexts/BusSelectionContext';
import LoginPage from './components/LoginPage';
import Tracker from './components/Tracker';
import NotificationContainer from './components/NotificationContainer';
import BusSelectionPage from './components/BusSelectionPage';
import { UserRole } from './types';

const libraries: ("places" | "drawing" | "geometry" | "visualization")[] = ["places"];

const App: React.FC = () => {
  const { isAuthenticated, userRole } = useAuth();
  const { isSelectionComplete } = useBusSelection();

  const showTracker =
    isAuthenticated &&
    (userRole === UserRole.Teacher || isSelectionComplete);

  return (
    <LoadScript
        googleMapsApiKey="AIzaSyA-0AfKNP0pnvRcX8c4mA_Zp8QESnXzyEI"
        libraries={libraries}
        loadingElement={<div className="h-screen w-screen bg-gray-900" />}
    >
      <div className="bg-gray-900 min-h-screen text-white font-sans">
        {!isAuthenticated ? (
          <LoginPage />
        ) : showTracker ? (
          <Tracker />
        ) : (
          <BusSelectionPage />
        )}
        <NotificationContainer />
      </div>
    </LoadScript>
  );
};

export default App;
