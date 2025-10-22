import type { Child, Geofence, Alert, Medication, Appointment, SymptomLog, PhysiologicalDataPoint, MoodLog } from '../types';

export const mockChild: Child = {
  name: 'Leo García',
  age: 8,
  avatarUrl: 'https://picsum.photos/seed/leo/100/100',
  location: {
    address: 'Parque Central, Calle Falsa 123',
    lat: 40.7128,
    lng: -74.0060,
  },
  device: {
    battery: 82,
    connectivity: 'online',
    lastSync: 'Hace 2 minutos',
  },
  position: { // Posición inicial para el mapa simulado (%)
    top: 50,
    left: 50,
  },
  heartRate: 85, // Ritmo cardíaco inicial
};

export const mockGeofences: Geofence[] = [
  { id: 'geo1', name: 'Casa', type: 'safe', active: true },
  { id: 'geo2', name: 'Colegio "Buena Esperanza"', type: 'safe', active: true },
  { id: 'geo3', name: 'Zona Industrial', type: 'danger', active: false },
];

export const mockAlerts: Alert[] = [
  { id: 'alert1', type: 'SOS', message: '¡Botón de pánico presionado!', timestamp: 'Hace 5 minutos', isNew: true },
  { id: 'alert2', type: 'Geofence', message: 'Salió de la geocerca "Colegio"', timestamp: 'Hace 25 minutos', isNew: false },
  { id: 'alert3', type: 'Battery', message: 'Batería baja (18%)', timestamp: 'Hace 1 hora', isNew: false },
];

export const mockMedications: Medication[] = [
    { id: 'med1', name: 'Amoxicilina', dose: '5ml', time: '08:00', taken: true },
    { id: 'med2', name: 'Paracetamol', dose: '10ml', time: '16:00', taken: false },
    { id: 'med3', name: 'Amoxicilina', dose: '5ml', time: '20:00', taken: false },
];

export const mockAppointments: Appointment[] = [
    { id: 'app1', specialist: 'Pediatra - Dr. Solís', reason: 'Control anual', date: '2024-08-15', time: '11:30' },
    { id: 'app2', specialist: 'Dentista', reason: 'Limpieza', date: '2024-09-02', time: '15:00' },
];

export const mockSymptomLogs: SymptomLog[] = [
    { id: 'sym1', symptom: 'Fiebre (38.5°C)', severity: 'Media', timestamp: 'Ayer, 21:00' },
    { id: 'sym2', symptom: 'Tos seca', severity: 'Baja', timestamp: 'Ayer, 18:30' },
];

export const mockMoodLogs: MoodLog[] = [
    { id: 'mood1', mood: '😊', label: 'Feliz', timestamp: 'Hoy, 09:00' },
    { id: 'mood2', mood: '😥', label: 'Triste', timestamp: 'Ayer, 15:30' },
    { id: 'mood3', mood: '😫', label: 'Cansado', timestamp: 'Hace 2 días, 20:00' },
    { id: 'mood4', mood: '🤩', label: 'Genial', timestamp: 'Hace 3 días, 11:00' },
];

export const mockHeartRateData: PhysiologicalDataPoint[] = [
    { time: '08:00', value: 85 },
    { time: '09:00', value: 95 },
    { time: '10:00', value: 110 },
    { time: '11:00', value: 105 },
    { time: '12:00', value: 90 },
    { time: '13:00', value: 88 },
    { time: '14:00', value: 115 },
];

export const mockActivityData: PhysiologicalDataPoint[] = [
    { time: 'Lunes', value: 8200 },
    { time: 'Martes', value: 9500 },
    { time: 'Miércoles', value: 7800 },
    { time: 'Jueves', value: 11200 },
    { time: 'Viernes', value: 10500 },
    { time: 'Sábado', value: 14300 },
    { time: 'Domingo', value: 8900 },
];