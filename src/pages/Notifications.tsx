import React, { useState } from 'react';
import Sidebar from './Sidebar';

interface Notification {
  id: string;
  type: 'warning' | 'info' | 'success';
  title: string;
  message: string;
  time: string;
}

interface NotificationsProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Notifications: React.FC<NotificationsProps> = ({ shgName = 'Loading...', onNavigate }) => {
  const [notifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'warning',
      title: 'EMI Payment Reminder',
      message: "Kavita Singh's EMI payment for ₹5,000 is delayed. Please follow up.",
      time: '2 hours ago'
    },
    {
      id: '2',
      type: 'warning',
      title: 'EMI Payment Reminder',
      message: "Latha Iyer's EMI payment for ₹4,167 is delayed. Please follow up.",
      time: '1 day ago'
    },
    {
      id: '3',
      type: 'info',
      title: 'Upcoming Meeting',
      message: 'Monthly general meeting scheduled for February 15, 2026 at 10:00 AM.',
      time: '2 days ago'
    },
    {
      id: '4',
      type: 'success',
      title: 'Loan Approved',
      message: 'Loan application for Sita Devi has been approved for ₹50,000.',
      time: '3 days ago'
    },
    {
      id: '5',
      type: 'success',
      title: 'Savings Milestone',
      message: 'Congratulations! Your SHG has reached ₹1,00,000 in total savings.',
      time: '1 week ago'
    }
  ]);

  const getIconAndColor = (type: Notification['type']) => {
    const config = {
      warning: { icon: '⚠', color: '#FFA726' },
      info: { icon: '📅', color: '#0277BD' },
      success: { icon: '✓', color: '#00897B' }
    };
    return config[type];
  };

  return (
    <div style={{
      fontFamily: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex',
      minHeight: '100vh',
      background: '#F5F5F5'
    }}>
      <Sidebar activePage="notifications" shgName={shgName} onNavigate={onNavigate} />

      <main style={{ flex: 1, marginLeft: '280px', padding: '3rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Notifications
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#616161' }}>
            Stay updated with important alerts and reminders
          </p>
        </div>

        {/* Notifications List */}
        <div style={{ marginBottom: '3rem' }}>
          {notifications.map(notification => {
            const { icon, color } = getIconAndColor(notification.type);
            return (
              <div key={notification.id} style={{
                display: 'flex',
                gap: '1.5rem',
                padding: '1.75rem',
                background: 'white',
                border: '1px solid #E0E0E0',
                borderRadius: '12px',
                marginBottom: '1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateX(0)';
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  flexShrink: 0,
                  background: `${color}15`,
                  color: color
                }}>
                  {icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontWeight: '600',
                    color: '#1A1A1A',
                    marginBottom: '0.5rem',
                    fontSize: '1.05rem'
                  }}>
                    {notification.title}
                  </div>
                  <div style={{
                    color: '#616161',
                    fontSize: '0.95rem',
                    marginBottom: '0.5rem',
                    lineHeight: '1.6'
                  }}>
                    {notification.message}
                  </div>
                  <div style={{
                    color: '#9E9E9E',
                    fontSize: '0.85rem'
                  }}>
                    {notification.time}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notification Settings */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
        }}>
          <h4 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: '#1A1A1A',
            marginBottom: '1rem'
          }}>
            Notification Preferences
          </h4>
          <p style={{ color: '#616161', marginBottom: '1.5rem' }}>
            Configure which notifications you want to receive:
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {[
              'EMI Payment Reminders',
              'Meeting Reminders',
              'Loan Updates',
              'Monthly Reports'
            ].map((item, index) => (
              <li key={index} style={{
                padding: '0.75rem 0',
                borderBottom: index < 3 ? '1px solid #E0E0E0' : 'none'
              }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  cursor: 'pointer'
                }}>
                  <input type="checkbox" defaultChecked style={{ width: 'auto' }} />
                  <span style={{ color: '#424242' }}>{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap');
        `}
      </style>
    </div>
  );
};

export default Notifications;