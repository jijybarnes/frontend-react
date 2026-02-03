export interface User {
  name: string;
  email: string;
  image: string;
}

export interface Session {
  user: User;
}

export interface AuthContextType {
  session: Session | null;
  signIn: (email: string, password: string) => Promise<Session>;
  signOut: () => void;
  loading: boolean;
}

export interface OrderFormData {
  modele: string;
  taille: 'S' | 'M' | 'L' | 'XL';
  couleur: string;
  nombre: number;
}

export interface Order extends OrderFormData {
  id: number;
  date: string;
  status: string;
}

export interface Store {
  id: number;
  name: string;
  address: string;
  distance: string;
}

export interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  trend?: string;
}

export interface TailleOption {
  value: 'S' | 'M' | 'L' | 'XL';
  label: string;
  description: string;
}
