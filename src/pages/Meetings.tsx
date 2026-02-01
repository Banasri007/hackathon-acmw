import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  status: 'Completed' | 'Upcoming' | 'Cancelled';
  attendance: string;
  agenda: string[];
  decisions: string[];
}

interface MeetingsProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Meetings: React.FC<MeetingsProps> = ({ shgName = 'Loading...', onNavigate }) => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  useEffect(() => {
    setMeetings([
      {
        id: '1',
        title: 'Monthly General Meeting',
        date: 'January 15, 2026',
        time: '10:00 AM',
        status: 'Completed',
        attendance: '18/20 members (90%)',
        agenda: [
          'Review monthly savings contributions',
          'Discuss new loan applications',
          'Plan upcoming community event'
        ],
        decisions: [
          'Approved loan of ₹40,000 for Sita Devi\'s business expansion',
          'Decided to increase monthly savings target by ₹500',
          'Scheduled community health camp for February 10'
        ]
      },
      {
        id: '2',
        title: 'Loan Review Meeting',
        date: 'December 28, 2025',
        time: '2:00 PM',
        status: 'Completed',
        attendance: '19/20 members (95%)',
        agenda: [
          'Review all active loans and EMI status',
          'Follow up on delayed payments',
          'Discuss loan policy updates'
        ],
        decisions: [
          'Contacted members with delayed EMI payments',
          'Extended grace period for one member due to medical emergency',
          'Updated loan interest rate policy for new applications'
        ]
      }
    ]);
  }, []);

  return (
    <div style={{
      fontFamily: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex',
      minHeight: '100vh',
      background: '#F5F5F5'
    }}>
      <Sidebar activePage="meetings" shgName={shgName} onNavigate={onNavigate} />

      <main style={{ flex: 1, marginLeft: '280px', padding: '3rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Meeting Records
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#616161' }}>
            Document and track SHG meetings
          </p>
        </div>

        {/* Meetings List */}
        <div style={{ marginBottom: '3rem' }}>
          {meetings.map(meeting => (
            <div key={meeting.id} style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '16px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <h4 style={{
                    fontSize: '1.4rem',
                    fontWeight: '700',
                    color: '#1A1A1A',
                    marginBottom: '0.5rem'
                  }}>
                    {meeting.title}
                  </h4>
                  <p style={{ color: '#9E9E9E', fontSize: '0.95rem' }}>
                    {meeting.date} • {meeting.time}
                  </p>
                </div>
                <span style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  background: '#00897B20',
                  color: '#00897B'
                }}>
                  {meeting.status}
                </span>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <strong style={{ color: '#1A1A1A', display: 'block', marginBottom: '0.75rem' }}>
                  Agenda:
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#616161', lineHeight: '1.8' }}>
                  {meeting.agenda.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <strong style={{ color: '#1A1A1A' }}>Attendance: </strong>
                <span style={{ color: '#616161' }}>{meeting.attendance}</span>
              </div>

              <div>
                <strong style={{ color: '#1A1A1A', display: 'block', marginBottom: '0.75rem' }}>
                  Key Decisions:
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#616161', lineHeight: '1.8' }}>
                  {meeting.decisions.map((decision, index) => (
                    <li key={index}>{decision}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          <StatCard icon="📅" value="3" label="Meetings This Quarter" />
          <StatCard icon="✓" value="90%" label="Avg Attendance" />
          <StatCard icon="📋" value="8" label="Decisions Made" />
          <StatCard icon="🎯" value="100%" label="Action Items Completed" />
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

const StatCard: React.FC<{ icon: string; value: string | number; label: string }> = ({ icon, value, label }) => (
  <div style={{
    background: 'white',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.3s ease'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.1)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.06)';
  }}>
    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>
    <div style={{
      fontSize: '2rem',
      fontWeight: '800',
      color: '#1A1A1A',
      marginBottom: '0.5rem'
    }}>
      {value}
    </div>
    <div style={{ color: '#9E9E9E', fontSize: '0.95rem', fontWeight: '500' }}>
      {label}
    </div>
  </div>
);

export default Meetings;