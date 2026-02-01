import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface LoginProps {
  onBack?: () => void;
}

const Login: React.FC<LoginProps> = ({ onBack }) => {
  const [role, setRole] = useState<'member' | 'leader' | 'superadmin' | null>(null);
  const [memberID, setMemberID] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!role) {
      setError('Please select a role first');
      return;
    }

    if (!memberID || !password) {
      setError('Please enter both Member ID and password');
      return;
    }

    setIsLoading(true);

    try {
      // For superadmin, use special credentials (admin/admin123)
      if (role === 'superadmin') {
        if (memberID.toLowerCase() !== 'admin' || password !== 'admin123') {
          throw new Error('Invalid super admin credentials. Use: admin / admin123');
        }
        // Create a superadmin user object and store directly
        const superAdminUser = {
          id: 'admin',
          memberID: 'admin',
          name: 'Super Admin',
          shgName: 'All SHGs',
          role: 'SuperAdmin'
        };
        const sessionId = 'admin-session-' + Date.now();
        localStorage.setItem('sessionId', sessionId);
        localStorage.setItem('user', JSON.stringify(superAdminUser));
        // Reload to trigger auth context to pick up the user
        window.location.reload();
        return;
      } else {
        await login(memberID, password);
      }
      // Navigation will happen automatically via App.tsx checking isAuthenticated
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, rgba(216,67,21,.06), rgba(255,167,38,.06))',
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{
        background: '#fff',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(45,27,16,.15)',
        width: '100%',
        maxWidth: '440px',
        border: '1px solid #d4c5ad'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            fontSize: '36px',
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #d84315, #ffa726)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>◆</div>
          <h1 style={{
            fontSize: '26px',
            fontWeight: '700',
            color: '#2d1b10',
            marginBottom: '6px'
          }}>
            Welcome Back
          </h1>
          <p style={{ color: '#5d4e37' }}>Select your role to continue</p>
        </div>

        {/* Role Selection */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '12px',
          marginBottom: '24px'
        }}>
          {[
            { key: 'member', icon: '👤', label: 'Member' },
            { key: 'leader', icon: '⭐', label: 'SHG Leader' },
            { key: 'superadmin', icon: '🛡️', label: 'Super Admin' }
          ].map((r) => (
            <button
              key={r.key}
              onClick={() => setRole(r.key as typeof role)}
              style={{
                padding: '20px 12px',
                border: role === r.key ? '2px solid #d84315' : '2px solid #d4c5ad',
                borderRadius: '12px',
                background: role === r.key
                  ? 'linear-gradient(135deg, rgba(216,67,21,.1), rgba(255,167,38,.1))'
                  : '#fff',
                boxShadow: role === r.key ? '0 4px 12px rgba(216,67,21,.2)' : 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all .2s'
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '6px' }}>{r.icon}</div>
              <div style={{ fontWeight: '600', fontSize: '14px', color: '#2d1b10' }}>
                {r.label}
              </div>
            </button>
          ))}
        </div>

        {error && (
          <div style={{
            padding: '12px',
            background: '#FFEBEE',
            color: '#D84315',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '13px',
            border: '1px solid #FFCDD2'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontWeight: '600',
              fontSize: '13px',
              color: '#2d1b10',
              marginBottom: '6px'
            }}>
              {role === 'superadmin' ? 'Admin ID' : 'Member ID'}
            </label>
            <input
              type="text"
              value={memberID}
              onChange={(e) => setMemberID(e.target.value)}
              placeholder={role === 'superadmin' ? 'Enter admin ID' : 'Enter your Member ID'}
              style={{
                width: '100%',
                padding: '10px 14px',
                border: '2px solid #d4c5ad',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontWeight: '600',
              fontSize: '13px',
              color: '#2d1b10',
              marginBottom: '6px'
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '10px 14px',
                border: '2px solid #d4c5ad',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !role}
            style={{
              width: '100%',
              padding: '12px',
              background: role && !isLoading
                ? 'linear-gradient(135deg, #d84315, #ff7043)'
                : '#ccc',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: role && !isLoading ? 'pointer' : 'not-allowed',
              boxShadow: role && !isLoading ? '0 4px 12px rgba(216,67,21,.3)' : 'none',
              fontFamily: 'inherit',
              transition: 'all .2s'
            }}
          >
            {isLoading ? 'Signing in...' : 'Login'}
          </button>

          {!role && (
            <p style={{
              textAlign: 'center',
              fontSize: '12px',
              color: '#c62828',
              marginTop: '8px'
            }}>
              Please select a role first
            </p>
          )}

          {onBack && (
            <div style={{ textAlign: 'center', marginTop: '18px' }}>
              <button
                type="button"
                onClick={onBack}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#5d4e37',
                  fontSize: '13px',
                  cursor: 'pointer',
                  fontFamily: 'inherit'
                }}
              >
                ← Back to Home
              </button>
            </div>
          )}

          {role && role !== 'superadmin' && (
            <div style={{
              marginTop: '18px',
              padding: '12px',
              background: '#f5f1e8',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#5d4e37'
            }}>
              <strong>Demo:</strong> Member ID: <strong>SHG001</strong>, Password: <strong>SHG001123</strong>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;

