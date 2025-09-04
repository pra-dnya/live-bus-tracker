

import React from 'react';
import { GoogleMap, Polyline, Circle, OverlayView } from '@react-google-maps/api';
import { Bus, Route } from '../types';
import BusMarker from './BusMarker';
import { CollegeIcon } from './icons';

interface MapProps {
  buses: Bus[];
  routes: Route[];
  selectedBusId: string | null;
  pinnedBusId: string | null;
  onSelectBus: (busId: string) => void;
}

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

// Center of the Tech University Campus in Bangalore
const center = {
  lat: 12.9716,
  lng: 77.5946,
};

// A dark theme for Google Maps from Snazzy Maps
const mapStyles = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9a76" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1f2835" }] },
  { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#f3d19c" }] },
  { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2f3948" }] },
  { featureType: "transit.station", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
  { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#17263c" }] },
];


const mapOptions = {
  styles: mapStyles,
  disableDefaultUI: true,
  zoomControl: true,
};

const Map: React.FC<MapProps> = ({ buses, routes, selectedBusId, pinnedBusId, onSelectBus }) => {
  return (
    <div className="relative w-full h-full bg-gray-900 overflow-hidden rounded-lg shadow-2xl border border-gray-700">
      <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={14}
          options={mapOptions}
      >
          {routes.map(route => (
              <React.Fragment key={route.id}>
                  <Polyline
                      path={route.path}
                      options={{
                          strokeColor: route.color,
                          strokeOpacity: 0.8,
                          strokeWeight: 4,
                          icons: [{
                              icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, scale: 3 },
                              offset: '0',
                              repeat: '20px'
                          }],
                      }}
                  />
                    {/* WiFi Hotspot markers */}
                    {route.wifiHotspots.map(index => {
                      const pos = route.path[index];
                      return <Circle
                              key={`${route.id}-wifi-${index}`}
                              center={pos}
                              radius={80} 
                              options={{
                                  strokeColor: '#60a5fa',
                                  strokeOpacity: 0.8,
                                  strokeWeight: 1,
                                  fillColor: '#60a5fa',
                                  fillOpacity: 0.2,
                              }}
                          />;
                  })}
                  {/* Hospital marker */}
                  {route.hospitalStopIndex !== undefined && (
                     <Circle
                        key={`${route.id}-hospital`}
                        center={route.path[route.hospitalStopIndex]}
                        radius={100}
                        options={{
                            strokeColor: '#f87171', // red-400
                            strokeOpacity: 0.9,
                            strokeWeight: 2,
                            fillColor: '#f87171',
                            fillOpacity: 0.3,
                        }}
                      />
                  )}
              </React.Fragment>
          ))}

          {buses.map(bus => (
              <BusMarker 
                  key={bus.id} 
                  bus={bus} 
                  onSelect={onSelectBus} 
                  isSelected={bus.id === selectedBusId}
                  isPinned={bus.id === pinnedBusId}
              />
          ))}

          <OverlayView
              position={center}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <div
                className="flex flex-col items-center transform -translate-x-1/2 -translate-y-full"
                style={{ zIndex: 50 }}
              >
                <CollegeIcon className="h-12 w-12 text-blue-300 drop-shadow-lg" />
                <div className="mt-2 bg-gray-900/80 rounded-full px-3 py-1 text-sm font-bold text-white whitespace-nowrap shadow-lg">
                  Apex Institute
                </div>
              </div>
          </OverlayView>
      </GoogleMap>
    </div>
  );
};

export default Map;