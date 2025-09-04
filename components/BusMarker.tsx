import React from 'react';
import { OverlayView } from '@react-google-maps/api';
import { Bus, ConnectionType } from '../types';
import { BusIcon, WifiIcon, CellularIcon, OfflineIcon } from './icons';

interface BusMarkerProps {
  bus: Bus;
  onSelect: (busId: string) => void;
  isSelected: boolean;
  isPinned: boolean;
}

const ConnectionStatusIcon: React.FC<{ connection: ConnectionType }> = ({ connection }) => {
  switch (connection) {
    case ConnectionType.WiFi:
      return <WifiIcon className="h-4 w-4 text-cyan-400" />;
    case ConnectionType.Cellular:
      return <CellularIcon className="h-4 w-4 text-green-400" />;
    case ConnectionType.Offline:
      return <OfflineIcon className="h-4 w-4 text-red-500" />;
    default:
      return null;
  }
};

const BusMarker: React.FC<BusMarkerProps> = ({ bus, onSelect, isSelected, isPinned }) => {
  const markerColor = {
    [ConnectionType.WiFi]: 'bg-cyan-500/50 border-cyan-400',
    [ConnectionType.Cellular]: 'bg-green-500/50 border-green-400',
    [ConnectionType.Offline]: 'bg-red-500/50 border-red-400',
  };

  return (
    <OverlayView
      position={bus.position}
      mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
    >
      <div
        className={`transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group relative`}
        onClick={() => onSelect(bus.id)}
        style={{ zIndex: isPinned ? 200 : (isSelected ? 100 : bus.pathIndex) }}
      >
        {isPinned && (
           <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-12 w-12 rounded-full bg-blue-400 opacity-75 animate-ping"></span>
        )}
        <div className={`relative flex flex-col items-center transition-transform duration-200 ${isSelected || isPinned ? 'scale-125' : 'group-hover:scale-110'}`}>
          <BusIcon className={`h-8 w-8 text-white p-1 rounded-full ${markerColor[bus.connection]} border-2 ${isPinned ? 'border-blue-300' : ''}`} />
          <div className="absolute -bottom-6 flex items-center bg-gray-900/80 rounded-full px-2 py-0.5 text-xs whitespace-nowrap shadow-lg">
            <span className="text-gray-300 font-bold mr-1">{bus.id}</span>
            <ConnectionStatusIcon connection={bus.connection} />
          </div>
        </div>
      </div>
    </OverlayView>
  );
};

export default BusMarker;