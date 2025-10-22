export type ViewType = 'location' | 'health' | 'physiology';

export interface Child {
  name: string;
  age: number;
  avatarUrl: string;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  device: {
    battery: number;
    connectivity: 'online' | 'offline';
    lastSync: string;
  };
  position: {
    top: number;
    left: number;
  };
  heartRate: number;
}

export interface Geofence {
  id: string;
  name: string;
  type: 'safe' | 'danger';
  active: boolean;
}

export interface Alert {
  id: string;
  type: 'SOS' | 'Geofence' | 'Battery' | 'Connectivity';
  message: string;
  timestamp: string;
  isNew: boolean;
}

export interface Medication {
  id: string;
  name: string;
  dose: string;
  time: string;
  taken: boolean;
}

export interface Appointment {
  id: string;
  specialist: string;
  reason: string;
  date: string;
  time: string;
}

export interface SymptomLog {
    id: string;
    symptom: string;
    severity: 'Baja' | 'Media' | 'Alta';
    timestamp: string;
}

export interface MoodLog {
    id: string;
    mood: string; // Emoji
    label: string;
    timestamp: string;
}

export interface PhysiologicalDataPoint {
    time: string;
    value: number;
}

export interface ToastNotification {
    id:string;
    type: 'success' | 'warning' | 'danger' | 'info';
    title: string;
    message: string;
}

export interface AlertModalInfo {
    isOpen: boolean;
    title: string;
    message: string;
    icon: string;
    color: 'red' | 'yellow' | 'green' | 'blue' | 'orange';
}