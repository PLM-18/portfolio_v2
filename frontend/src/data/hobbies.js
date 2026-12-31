import carlosPrates from '../assets/hobbies/carlos-prates.jpg';
import maxVerstappen from '../assets/hobbies/max-verstappen.jpg';
import realMadrid from '../assets/hobbies/real-madrid.png';

// Cards in the "Hobbies.fig" app on the left monitor.
// `kind` picks the animated artwork drawn on the back of the card.
export const HOBBIES = [
  { name: 'MMA', icon: '🥊', c: ['#c2410c', '#7c2d12'], kind: 'img', img: carlosPrates, cap: 'Carlos Prates', sub: 'MMA', tint: 355 },
  { name: 'Formula 1', icon: '🏎️', c: ['#1d4ed8', '#1e3a8a'], kind: 'img', img: maxVerstappen, cap: 'Max Verstappen', sub: 'Red Bull Racing', tint: 215 },
  { name: 'Gaming', icon: '🎮', c: ['#7e22ce', '#4c1d95'], kind: 'games', cap: 'Gaming', sub: 'Currently in rotation' },
  { name: 'Running', icon: '🏃', c: ['#16a34a', '#14532d'], kind: 'runner', cap: 'Running', sub: 'Pavement, early mornings' },
  { name: 'Football', icon: '⚽', c: ['#ca8a04', '#78350f'], kind: 'logo', img: realMadrid, cap: 'Real Madrid', sub: 'Hala Madrid' },
  { name: 'Photography', icon: '📷', c: ['#0e7490', '#164e63'], kind: 'photog', cap: 'Photography', sub: 'Chasing light' },
];

export const GAMES_IN_ROTATION = ['Forza Horizon 4', 'EA FC', 'Battlefield', 'Need for Speed', 'Euro Truck Simulator'];
