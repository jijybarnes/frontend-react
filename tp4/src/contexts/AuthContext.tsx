import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, Session } from '../types';

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USER = {
  email: 'admin@test.com',
  password: 'admin123',
  name: 'Admin Vélo',
  avatar: ''
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedSession = localStorage.getItem('veloManagerSession');
    if (storedSession) {
      try {
        setSession(JSON.parse(storedSession));
      } catch (error) {
        console.error('Error parsing session:', error);
        localStorage.removeItem('veloManagerSession');
      }
    }
    setLoading(false);
  }, []);

  const signIn = (email: string, password: string): Promise<Session> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === MOCK_USER.email && password === MOCK_USER.password) {
          const userSession: Session = {
            user: {
              name: MOCK_USER.name,
              email: MOCK_USER.email,
              image: MOCK_USER.avatar
            }
          };
          setSession(userSession);
          localStorage.setItem('veloManagerSession', JSON.stringify(userSession));
          resolve(userSession);
        } else {
          reject(new Error('Email ou mot de passe incorrect'));
        }
      }, 800);
    });
  };

  const signOut = (): void => {
    setSession(null);
    localStorage.removeItem('veloManagerSession');
  };

  return (
    <AuthContext.Provider value={{ session, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
