import React from 'react';
import { Bus, ConnectionType, Route } from '../types';
import { WifiIcon, CellularIcon, OfflineIcon, BusIcon, PinIcon } from './icons';

interface BusInfoPanelProps {
  selectedBus: Bus | undefined;
  allBuses: Bus[];
  routes: Route[];
  onSelectBus: (busId: string) => void;
  pinnedBusId: string | null;
  onPinBus: (busId: string) => void;
}

const ConnectionInfo: React.FC<{ connection: ConnectionType }> = ({ connection }) => {
  const styles = {
    [ConnectionType.WiFi]: { text: 'WiFi', color: 'text-cyan-400', icon: <WifiIcon className="h-5 w-5" /> },
    [ConnectionType.Cellular]: { text: 'Cellular', color: 'text-green-400', icon: <CellularIcon className="h-5 w-5" /> },
    [ConnectionType.Offline]: { text: 'Offline', color: 'text-red-500', icon: <OfflineIcon className="h-5 w-5" /> },
  };
  const { text, color, icon } = styles[connection];
  return (
    <div className={`flex items-center space-x-2 ${color}`}>
      {icon}
      <span className="font-semibold">{text}</span>
    </div>
  );
};

const SelectedBusDetails: React.FC<{ bus: Bus; route: Route | undefined; pinnedBusId: string | null; onPinBus: (busId: string) => void; }> = ({ bus, route, pinnedBusId, onPinBus }) => {
  const isPinned = bus.id === pinnedBusId;
  return (
    <div className="p-4 bg-gray-800/50 rounded-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <BusIcon className="h-10 w-10 text-white p-2 bg-gray-700 rounded-full mr-4" />
          <div>
            <h2 className="text-2xl font-bold text-white">{bus.id}</h2>
            <p className="text-sm font-semibold" style={{ color: route ? route.color : 'text-gray-400' }}>
              {route ? route.name : 'Unknown Route'}
            </p>
          </div>
        </div>
        <button
          onClick={() => onPinBus(bus.id)}
          className={`p-2 rounded-full transition-all duration-200 ${isPinned ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
          aria-label={isPinned ? 'Unpin bus' : 'Pin bus'}
          title={isPinned ? 'Unpin bus' : 'Pin bus'}
        >
          <PinIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="space-y-3 text-gray-300">
        <div className="flex justify-between items-center bg-gray-900/70 p-2 rounded-md">
          <span className="font-bold">Status:</span>
          <ConnectionInfo connection={bus.connection} />
        </div>
        <div className="flex justify-between items-center bg-gray-900/70 p-2 rounded-md">
          <span className="font-bold">Speed:</span>
          <span className="font-mono text-lg text-white">{bus.speed} km/h</span>
        </div>
        <div className="flex justify-between items-center bg-gray-900/70 p-2 rounded-md">
          <span className="font-bold">Last Update:</span>
          <span className="font-mono text-sm text-gray-400">{new Date(bus.lastUpdated).toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

const AllBusesList: React.FC<{ buses: Bus[], routes: Route[], onSelectBus: (busId: string) => void, pinnedBusId: string | null }> = ({ buses, routes, onSelectBus, pinnedBusId }) => (
    <div>
        <h3 className="text-xl font-bold text-white mb-4 px-2">All Active Buses</h3>
        <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
        {buses.map(bus => {
            const route = routes.find(r => r.id === bus.routeId);
            const isPinned = bus.id === pinnedBusId;
            return (
                <div key={bus.id} onClick={() => onSelectBus(bus.id)} className={`p-3 rounded-lg flex items-center justify-between cursor-pointer transition-colors bg-gray-800 hover:bg-gray-700 ${isPinned ? 'ring-2 ring-blue-400' : ''}`}>
                    <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: route ? route.color : '#6b7280' }}></div>
                        <div>
                            <p className="font-bold text-white">{bus.id}</p>
                            <p className="text-xs text-gray-400">{route?.name}</p>
                        </div>
                    </div>
                     {isPinned && <PinIcon className="h-5 w-5 text-blue-400" />}
                    <ConnectionInfo connection={bus.connection} />
                </div>
            );
        })}
        </div>
    </div>
);


const BusInfoPanel: React.FC<BusInfoPanelProps> = ({ selectedBus, allBuses, routes, onSelectBus, pinnedBusId, onPinBus }) => {
  const route = routes.find(r => r.id === selectedBus?.routeId);
  return (
    <div className="w-full md:w-80 lg:w-96 p-4 bg-gray-900/50 backdrop-blur-sm border-l border-gray-700 text-gray-200 flex flex-col">
      {selectedBus ? (
          <div>
            {!pinnedBusId && <button onClick={() => onSelectBus('')} className="text-blue-400 hover:text-blue-300 mb-4 text-sm">&larr; Back to all buses</button>}
            <SelectedBusDetails bus={selectedBus} route={route} pinnedBusId={pinnedBusId} onPinBus={onPinBus}/>
          </div>
      ) : (
        <AllBusesList buses={allBuses} routes={routes} onSelectBus={onSelectBus} pinnedBusId={pinnedBusId} />
      )}
    </div>
  );
};

export default BusInfoPanel;