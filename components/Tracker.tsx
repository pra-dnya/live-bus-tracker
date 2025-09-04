import React, { useState, useMemo, useEffect, useRef } from 'react';
import Header from './Header';
import Map from './Map';
import BusInfoPanel from './BusInfoPanel';
import { useBusData } from '../hooks/useBusData';
import { useNotification } from '../contexts/NotificationContext';
import { useBusSelection } from '../contexts/BusSelectionContext';
import { useAuth } from '../contexts/AuthContext';
import { Bus, ConnectionType, UserRole } from '../types';

const Tracker: React.FC = () => {
  const { buses: allBuses, routes } = useBusData();
  const { userRole } = useAuth();
  const { selectedBusIds } = useBusSelection();

  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);
  const [pinnedBusId, setPinnedBusId] = useState<string | null>(null);
  const { addNotification } = useNotification();
  const previousBuses = useRef<Bus[]>([]);
  
  const buses = useMemo(() => {
    if (userRole === UserRole.Teacher) {
      return allBuses;
    }
    return allBuses.filter(bus => selectedBusIds.has(bus.id));
  }, [allBuses, selectedBusIds, userRole]);
  
  useEffect(() => {
    if (buses.length > 0) {
        if (selectedBusId && !buses.some(b => b.id === selectedBusId)) {
            setSelectedBusId(null);
        }
        if (pinnedBusId && !buses.some(b => b.id === pinnedBusId)) {
            setPinnedBusId(null);
        }
    } else {
        setSelectedBusId(null);
        setPinnedBusId(null);
    }
  }, [buses, selectedBusId, pinnedBusId]);

  useEffect(() => {
    const busSource = pinnedBusId ? buses.filter(b => b.id === pinnedBusId) : buses;

    busSource.forEach(currentBus => {
      const oldBus = previousBuses.current.find(b => b.id === currentBus.id);
      if (!oldBus) return;

      if (oldBus.connection !== currentBus.connection) {
        if (currentBus.connection === ConnectionType.Offline) {
          addNotification('Connection Lost', `Bus ${currentBus.id} has gone offline.`, 'warning');
        } else if (oldBus.connection === ConnectionType.Offline) {
          addNotification('Connection Restored', `Bus ${currentBus.id} is back online via ${currentBus.connection}.`, 'success');
        }
      }
      
      const route = routes.find(r => r.id === currentBus.routeId);
      if (route && route.hospitalStopIndex !== undefined) {
        const hospitalIndex = route.hospitalStopIndex;
        if (currentBus.pathIndex === hospitalIndex && oldBus.pathIndex !== hospitalIndex) {
            addNotification('Hospital Arrival', `Bus ${currentBus.id} has arrived at City Hospital.`, 'info');
        }
        if (currentBus.pathIndex !== hospitalIndex && oldBus.pathIndex === hospitalIndex) {
            addNotification('Hospital Departure', `Bus ${currentBus.id} has departed from City Hospital.`, 'info');
        }
      }
    });

    previousBuses.current = JSON.parse(JSON.stringify(buses));
  }, [buses, routes, addNotification, pinnedBusId]);


  const handleSelectBus = (busId: string) => {
    if (pinnedBusId && busId !== pinnedBusId && busId !== '') {
        addNotification('Focus Mode Active', `Please unpin Bus ${pinnedBusId} to select another bus.`, 'info');
        return;
    }
    setSelectedBusId(prevId => (prevId === busId ? null : busId));
  };
  
  const handlePinBus = (busId: string) => {
      setPinnedBusId(prevId => {
          const newPinnedId = prevId === busId ? null : busId;
          if (newPinnedId) {
              setSelectedBusId(newPinnedId);
          }
          return newPinnedId;
      });
  };

  const selectedBus = useMemo(() =>
    buses.find(bus => bus.id === selectedBusId),
    [buses, selectedBusId]
  );
  
  if (buses.length === 0 && userRole !== UserRole.Teacher) {
      return (
         <div className="flex flex-col h-screen">
            <Header />
            <main className="flex-grow flex items-center justify-center text-center pt-16">
                <div>
                    <h2 className="text-2xl font-bold text-white">No Buses Selected</h2>
                    <p className="text-gray-400 mt-2">Click "Edit Selection" in the header to choose which buses to track.</p>
                </div>
            </main>
         </div>
      )
  }

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-grow flex pt-16 flex-col md:flex-row">
        <div className="flex-grow p-4 h-[calc(100vh-250px)] md:h-auto md:w-[calc(100%-24rem)]">
          <Map
            buses={buses}
            routes={routes}
            selectedBusId={selectedBusId}
            pinnedBusId={pinnedBusId}
            onSelectBus={handleSelectBus}
          />
        </div>
        <aside className="w-full md:w-96 flex-shrink-0 h-[250px] md:h-auto">
          <BusInfoPanel
            selectedBus={selectedBus}
            allBuses={buses}
            routes={routes}
            onSelectBus={handleSelectBus}
            pinnedBusId={pinnedBusId}
            onPinBus={handlePinBus}
          />
        </aside>
      </main>
    </div>
  );
};

export default Tracker;