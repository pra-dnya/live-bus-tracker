import React from 'react';
import { useBusData } from '../hooks/useBusData';
import { useBusSelection } from '../contexts/BusSelectionContext';
import { BusIcon } from './icons';

const BusSelectionPage: React.FC = () => {
  const { routes, buses } = useBusData();
  const { selectedBusIds, setSelectedBusIds, confirmSelection } = useBusSelection();

  const handleToggleBus = (busId: string) => {
    setSelectedBusIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(busId)) {
        newSet.delete(busId);
      } else {
        newSet.add(busId);
      }
      return newSet;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confirmSelection();
  };

  const busesByRoute = routes.map(route => ({
    ...route,
    buses: buses.filter(bus => bus.routeId === route.id),
  }));

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-2xl p-8 space-y-8 bg-gray-800 rounded-2xl shadow-2xl">
        <div className="text-center">
          <BusIcon className="w-16 h-16 mx-auto text-blue-400" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">Select Your Buses</h1>
          <p className="mt-2 text-gray-400">Choose the buses you want to track on the map.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-4">
            {busesByRoute.map(route => (
              <div key={route.id}>
                <h3 className="text-lg font-semibold mb-2" style={{ color: route.color }}>{route.name}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {route.buses.map(bus => (
                    <label key={bus.id} htmlFor={`bus-${bus.id}`} className={`p-3 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all border-2 ${selectedBusIds.has(bus.id) ? 'border-blue-500 bg-blue-900/50' : 'border-gray-600 bg-gray-700 hover:bg-gray-600'}`}>
                      <input
                        type="checkbox"
                        id={`bus-${bus.id}`}
                        checked={selectedBusIds.has(bus.id)}
                        onChange={() => handleToggleBus(bus.id)}
                        className="sr-only"
                      />
                      <span className="font-bold text-lg text-white">{bus.id}</span>
                      <span className="text-xs text-gray-400">On Route</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div>
            <button
              type="submit"
              disabled={selectedBusIds.size === 0}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-800 transition-transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Track {selectedBusIds.size} {selectedBusIds.size === 1 ? 'Bus' : 'Buses'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BusSelectionPage;