export enum ConnectionType {
  WiFi = 'WiFi',
  Cellular = 'Cellular',
  Offline = 'Offline',
}

export interface Bus {
  id: string;
  routeId: string;
  position: { lat: number; lng: number };
  pathIndex: number;
  speed: number;
  connection: ConnectionType;
  lastUpdated: number;
}

export interface Route {
  id: string;
  name: string;
  path: { lat: number; lng: number }[];
  color: string;
  wifiHotspots: number[];
  hospitalStopIndex?: number;
}

export enum UserRole {
  Student = 'Student',
  Parent = 'Parent',
  Teacher = 'Teacher',
}

export type NotificationType = 'info' | 'warning' | 'success' | 'error';

export interface NotificationMessage {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
}
