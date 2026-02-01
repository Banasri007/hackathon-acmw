import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { fetchMembers, type Member as APIMember } from '../utils/api';

// Type Definitions
interface Member {
  id: string;
  name: string;
  role: string;
  age: number;
  attendance: number;
  savings: number;
  loanStatus: string;
  emiStatus: string;
  joinDate: string;
}

interface MembersProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Members: React.FC<MembersProps> = ({ 
  shgName = 'Loading...', 
  onNavigate 
}) => {
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadMembers = async () => {
      setIsLoading(true);
      
      try {
        const apiMembers = await fetchMembers();
        // Transform API data to component format
        const transformedMembers: Member[] = apiMembers.map(apiMember => ({
          id: apiMember.id,
          name: apiMember.name,
          role: apiMember.role,
          age: apiMember.age,
          attendance: apiMember.attendance,
          savings: apiMember.savings,
          loanStatus: apiMember.loanStatus,
          emiStatus: apiMember.emiStatus,
          joinDate: apiMember.joinDate
        }));
        
        setMembers(transformedMembers);
      } catch (error) {
        console.error('Error loading members:', error);
        setMembers([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadMembers();
  }, []);

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getBadgeColor = (status: string): string => {
    const colors: { [key: string]: string } = {
      'President': '#D84315',
      'Treasurer': '#00897B',
      'Secretary': '#0277BD',
      'Member': '#616161',
      'Active': '#FFA726',
      'Closed': '#00897B',
      'None': '#9E9E9E',
      'On Time': '#00897B',
      'Delayed': '#D84315',
      'Completed': '#0277BD',
      'N/A': '#9E9E9E'
    };
    return colors[status] || '#9E9E9E';
  };

  return (
    <div style={{
      fontFamily: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex',
      minHeight: '100vh',
      background: '#F5F5F5'
    }}>
      <Sidebar activePage="members" shgName={shgName} onNavigate={onNavigate} />

      <main style={{
        flex: 1,
        marginLeft: '280px',
        padding: '3rem'
      }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Member Management
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: '#616161'
          }}>
            View and manage all members in your SHG ({members.length} members)
          </p>
        </div>

        {/* Members Table */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
          overflow: 'hidden',
          marginBottom: '2rem'
        }}>
          <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #E0E0E0' }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1A1A1A'
            }}>
              All Members
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  <th style={tableHeaderStyle}>Name</th>
                  <th style={tableHeaderStyle}>Role</th>
                  <th style={tableHeaderStyle}>Age</th>
                  <th style={tableHeaderStyle}>Attendance</th>
                  <th style={tableHeaderStyle}>Savings</th>
                  <th style={tableHeaderStyle}>Loan Status</th>
                  <th style={tableHeaderStyle}>EMI Status</th>
                  <th style={tableHeaderStyle}>Join Date</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '3rem', color: '#9E9E9E' }}>
                      Loading members...
                    </td>
                  </tr>
                ) : (
                  members.map(member => (
                    <tr key={member.id} style={{
                      borderBottom: '1px solid #F0F0F0',
                      transition: 'background 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#FAFAFA'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                      <td style={tableCellStyle}>
                        <strong style={{ color: '#1A1A1A' }}>{member.name}</strong>
                      </td>
                      <td style={tableCellStyle}>
                        <span style={{
                          padding: '0.4rem 0.8rem',
                          borderRadius: '6px',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          background: `${getBadgeColor(member.role)}20`,
                          color: getBadgeColor(member.role)
                        }}>
                          {member.role}
                        </span>
                      </td>
                      <td style={tableCellStyle}>{member.age}</td>
                      <td style={tableCellStyle}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div style={{
                            flex: 1,
                            height: '8px',
                            background: '#E0E0E0',
                            borderRadius: '4px',
                            overflow: 'hidden',
                            maxWidth: '100px'
                          }}>
                            <div style={{
                              height: '100%',
                              width: `${member.attendance}%`,
                              background: member.attendance >= 90 ? '#00897B' : member.attendance >= 80 ? '#FFA726' : '#D84315',
                              borderRadius: '4px'
                            }} />
                          </div>
                          <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{member.attendance}%</span>
                        </div>
                      </td>
                      <td style={tableCellStyle}>
                        <strong>{formatCurrency(member.savings)}</strong>
                      </td>
                      <td style={tableCellStyle}>
                        <span style={{
                          padding: '0.4rem 0.8rem',
                          borderRadius: '6px',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          background: `${getBadgeColor(member.loanStatus)}20`,
                          color: getBadgeColor(member.loanStatus)
                        }}>
                          {member.loanStatus}
                        </span>
                      </td>
                      <td style={tableCellStyle}>
                        <span style={{
                          padding: '0.4rem 0.8rem',
                          borderRadius: '6px',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          background: `${getBadgeColor(member.emiStatus)}20`,
                          color: getBadgeColor(member.emiStatus)
                        }}>
                          {member.emiStatus}
                        </span>
                      </td>
                      <td style={tableCellStyle}>{member.joinDate}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          <div style={cardStyle}>
            <h4 style={cardTitleStyle}>Key Insights</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginTop: '1rem' }}>
              <li style={insightItemStyle}>
                📊 Track attendance patterns to identify engagement trends
              </li>
              <li style={insightItemStyle}>
                💰 Monitor individual savings contributions
              </li>
              <li style={{ padding: '0.75rem 0', color: '#1A1A1A' }}>
                ⚠️ Identify members with delayed EMI payments
              </li>
            </ul>
          </div>

          <div style={cardStyle}>
            <h4 style={cardTitleStyle}>Role Distribution</h4>
            <p style={{ color: '#616161', lineHeight: '1.7', marginTop: '1rem' }}>
              Each SHG typically has 1 President, 1 Treasurer, 1 Secretary, and multiple members. 
              Roles help distribute responsibilities and ensure smooth group operations.
            </p>
          </div>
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

// Styles
const tableHeaderStyle: React.CSSProperties = {
  padding: '1rem 1.5rem',
  textAlign: 'left',
  fontSize: '0.85rem',
  fontWeight: '700',
  color: '#616161',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const tableCellStyle: React.CSSProperties = {
  padding: '1.25rem 1.5rem',
  fontSize: '0.95rem',
  color: '#424242'
};

const cardStyle: React.CSSProperties = {
  background: 'white',
  padding: '2rem',
  borderRadius: '16px',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: '1.15rem',
  fontWeight: '700',
  color: '#1A1A1A',
  marginBottom: '0.5rem'
};

const insightItemStyle: React.CSSProperties = {
  padding: '0.75rem 0',
  borderBottom: '1px solid #E0E0E0',
  color: '#424242'
};

export default Members;