
import { useState, useEffect, useCallback } from 'react';
import { Bus, ConnectionType, Route } from '../types';

// New routes based in Bangalore, India
const INITIAL_ROUTES: Route[] = [
  {
    id: 'R1',
    name: 'Campus-Majestic Express',
    color: '#60a5fa', // blue-400
    path: [
      { lat: 12.9716, lng: 77.5946 }, // Tech University Campus
      { lat: 12.9740, lng: 77.5850 },
      { lat: 12.9767, lng: 77.5713 }, // Majestic Hub
      { lat: 12.9740, lng: 77.5850 },
      { lat: 12.9716, lng: 77.5946 },
    ],
    wifiHotspots: [0, 2, 4],
  },
  {
    id: 'R2',
    name: 'Campus-Hospital Line',
    color: '#4ade80', // green-400
    path: [
      { lat: 12.9716, lng: 77.5946 }, // Tech University Campus
      { lat: 12.9800, lng: 77.6000 },
      { lat: 12.9895, lng: 77.6028 }, // City Hospital
      { lat: 12.9800, lng: 77.6000 },
      { lat: 12.9716, lng: 77.5946 },
    ],
    wifiHotspots: [0, 2, 4],
    hospitalStopIndex: 2,
  },
   {
    id: 'R3',
    name: 'Koramangala Shuttle',
    color: '#f87171', // red-400
    path: [
      { lat: 12.9716, lng: 77.5946 }, // Tech University Campus
      { lat: 12.9520, lng: 77.6150 },
      { lat: 12.9357, lng: 77.6245 }, // Koramangala Hub
      { lat: 12.9280, lng: 77.6300 },
      { lat: 12.9357, lng: 77.6245 },
      { lat: 12.9520, lng: 77.6150 },
      { lat: 12.9716, lng: 77.5946 },
    ],
    wifiHotspots: [0, 3, 6],
  },
];

const INITIAL_BUSES: Bus[] = [
  { id: 'B-01', routeId: 'R1', position: INITIAL_ROUTES[0].path[0], pathIndex: 0, speed: 45, connection: ConnectionType.WiFi, lastUpdated: Date.now() },
  { id: 'B-02', routeId: 'R1', position: INITIAL_ROUTES[0].path[2], pathIndex: 2, speed: 50, connection: ConnectionType.Cellular, lastUpdated: Date.now() },
  { id: 'B-03', routeId: 'R2', position: INITIAL_ROUTES[1].path[0], pathIndex: 0, speed: 30, connection: ConnectionType.WiFi, lastUpdated: Date.now() },
  { id: 'B-04', routeId: 'R2', position: INITIAL_ROUTES[1].path[1], pathIndex: 1, speed: 35, connection: ConnectionType.Cellular, lastUpdated: Date.now() },
  { id: 'B-05', routeId: 'R3', position: INITIAL_ROUTES[2].path[1], pathIndex: 1, speed: 60, connection: ConnectionType.Cellular, lastUpdated: Date.now() },
  { id: 'B-06', routeId: 'R3', position: INITIAL_ROUTES[2].path[4], pathIndex: 4, speed: 0, connection: ConnectionType.Offline, lastUpdated: Date.now() },
];


export const useBusData = () => {
  const [buses, setBuses] = useState<Bus[]>(INITIAL_BUSES);
  const routes = INITIAL_ROUTES;

  const updateBusData = useCallback(() => {
    setBuses(prevBuses => 
      prevBuses.map(bus => {
        const route = routes.find(r => r.id === bus.routeId);
        if (!route) return bus;

        // Update position
        let newPathIndex = (bus.pathIndex + 1) % route.path.length;
        const newPosition = route.path[newPathIndex];
        
        // Update speed
        const newSpeed = Math.max(0, bus.speed + Math.floor(Math.random() * 11) - 5);

        // Update connection type
        let newConnection = bus.connection;
        if (route.wifiHotspots.includes(newPathIndex)) {
            newConnection = ConnectionType.WiFi; // At a station/hotspot
        } else {
             // 70% chance of cellular, 20% wifi, 10% offline when not at hotspot
            const rand = Math.random();
            if (rand < 0.7) newConnection = ConnectionType.Cellular;
            else if (rand < 0.9) newConnection = ConnectionType.WiFi; 
            else newConnection = ConnectionType.Offline;
        }
        
        // If speed is 0 for a bit, go offline
        if (newSpeed === 0 && Math.random() < 0.3) {
            newConnection = ConnectionType.Offline;
        }

        return {
          ...bus,
          pathIndex: newPathIndex,
          position: newPosition,
          speed: newSpeed,
          connection: newConnection,
          lastUpdated: Date.now(),
        };
      })
    );
  }, [routes]);
  
  useEffect(() => {
    const intervalId = setInterval(updateBusData, 2000);
    return () => clearInterval(intervalId);
  }, [updateBusData]);

  return { buses, routes };
};
