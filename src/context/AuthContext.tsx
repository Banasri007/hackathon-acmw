import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  memberID: string;
  name: string;
  shgName: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  sessionId: string | null;
  login: (memberID: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const storedSessionId = localStorage.getItem('sessionId');
      const storedUser = localStorage.getItem('user');
      
      // Check for superadmin user first
      if (storedUser && storedSessionId?.startsWith('admin-session-')) {
        try {
          const user = JSON.parse(storedUser);
          if (user.role === 'SuperAdmin') {
            setUser(user);
            setSessionId(storedSessionId);
            setIsLoading(false);
            return;
          }
        } catch (error) {
          console.error('Error parsing stored user:', error);
        }
      }
      
      // Regular member/leader session check
      if (storedSessionId && !storedSessionId.startsWith('admin-session-')) {
        try {
          const response = await fetch('/api/auth/verify', {
            headers: {
              'x-session-id': storedSessionId
            }
          });
          const data = await response.json();
          if (data.authenticated && data.member) {
            setUser(data.member);
            setSessionId(storedSessionId);
          } else {
            localStorage.removeItem('sessionId');
            localStorage.removeItem('user');
          }
        } catch (error) {
          console.error('Session verification failed:', error);
          localStorage.removeItem('sessionId');
          localStorage.removeItem('user');
        }
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const login = async (memberID: string, password: string) => {
    try {
      const url = '/api/auth/login';
      console.log('Attempting login to:', url);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ memberID, password })
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      // Check if response is actually JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response received:', text.substring(0, 500));
        if (text.includes('<!DOCTYPE') || text.includes('<html')) {
          throw new Error('Backend server not responding correctly. Please ensure the backend is running on port 3001 and restart both servers.');
        }
        throw new Error('Server returned an invalid response. Please check the console for details.');
      }

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Login failed');
      }

      const data = await response.json();
      setUser(data.member);
      setSessionId(data.sessionId);
      localStorage.setItem('sessionId', data.sessionId);
      // Force a page reload to ensure all components get the new auth state
      window.location.reload();
    } catch (error) {
      console.error('Login error:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Cannot connect to server. Please make sure the backend is running on port 3001.');
      }
      if (error instanceof SyntaxError && error.message.includes('JSON')) {
        throw new Error('Server returned invalid data. Please ensure the backend server is running and restart both frontend and backend.');
      }
      throw error;
    }
  };

  const logout = async () => {
    if (sessionId && !sessionId.startsWith('admin-session-')) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-session-id': sessionId
          },
          body: JSON.stringify({ sessionId })
        });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    setUser(null);
    setSessionId(null);
    localStorage.removeItem('sessionId');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        sessionId,
        login,
        logout,
        isAuthenticated: !!user,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

