import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { fetchLoans, type Loan as APILoan } from '../utils/api';

interface Loan {
  id: string;
  memberName: string;
  role: string;
  loanAmount: number;
  loanStatus: 'Active' | 'Closed';
  emiStatus: 'On Time' | 'Delayed' | 'Completed';
  loanDate: string;
}

interface LoansProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Loans: React.FC<LoansProps> = ({ shgName = 'Loading...', onNavigate }) => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [stats, setStats] = useState({
    totalLoans: 0,
    activeLoans: 0,
    closedLoans: 0,
    totalAmount: 0
  });

  useEffect(() => {
    const loadLoans = async () => {
      setIsLoading(true);
      
      try {
        const apiLoans = await fetchLoans();
        // Transform API data to component format
        const transformedLoans: Loan[] = apiLoans.map(apiLoan => ({
          id: apiLoan.id,
          memberName: apiLoan.memberName,
          role: apiLoan.role,
          loanAmount: apiLoan.loanAmount,
          loanStatus: apiLoan.loanStatus as 'Active' | 'Closed',
          emiStatus: apiLoan.emiStatus as 'On Time' | 'Delayed' | 'Completed',
          loanDate: apiLoan.loanDate
        }));

        setLoans(transformedLoans);
        setStats({
          totalLoans: transformedLoans.length,
          activeLoans: transformedLoans.filter(l => l.loanStatus === 'Active').length,
          closedLoans: transformedLoans.filter(l => l.loanStatus === 'Closed').length,
          totalAmount: transformedLoans.reduce((sum, l) => sum + l.loanAmount, 0)
        });
      } catch (error) {
        console.error('Error loading loans:', error);
        setLoans([]);
        setStats({
          totalLoans: 0,
          activeLoans: 0,
          closedLoans: 0,
          totalAmount: 0
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadLoans();
  }, []);

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getBadgeColor = (status: string): string => {
    const colors: { [key: string]: string } = {
      'Active': '#FFA726',
      'Closed': '#00897B',
      'On Time': '#00897B',
      'Delayed': '#D84315',
      'Completed': '#0277BD'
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
      <Sidebar activePage="loans" shgName={shgName} onNavigate={onNavigate} />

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
            Loan Management
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: '#616161'
          }}>
            Track and manage member loans and EMI payments
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <StatCard icon="📋" value={stats.totalLoans} label="Total Loans" />
          <StatCard icon="📊" value={stats.activeLoans} label="Active Loans" />
          <StatCard icon="✓" value={stats.closedLoans} label="Closed Loans" />
          <StatCard icon="💰" value={formatCurrency(stats.totalAmount)} label="Total Loan Amount" />
        </div>

        {/* Alert */}
        <div style={{
          padding: '1.25rem 1.5rem',
          background: 'white',
          color: '#1A1A1A',
          borderRadius: '12px',
          borderLeft: '4px solid #FFA726',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
          marginBottom: '2rem'
        }}>
          <strong style={{ color: '#FFA726', marginRight: '0.5rem', }}>⚠</strong>
          Rows highlighted in red indicate members with delayed EMI payments. Please follow up with these members promptly.
        </div>

        {/* Loans Table */}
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
              All Loans
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  <th style={tableHeaderStyle}>Member Name</th>
                  <th style={tableHeaderStyle}>Role</th>
                  <th style={tableHeaderStyle}>Loan Amount</th>
                  <th style={tableHeaderStyle}>Loan Status</th>
                  <th style={tableHeaderStyle}>EMI Status</th>
                  <th style={tableHeaderStyle}>Loan Date</th>
                  <th style={tableHeaderStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: '#9E9E9E' }}>
                      Loading loan data...
                    </td>
                  </tr>
                ) : (
                  loans.map(loan => (
                    <tr 
                      key={loan.id} 
                      style={{
                        borderBottom: '1px solid #F0F0F0',
                        background: loan.emiStatus === 'Delayed' ? '#FFEBEE' : 'transparent',
                        transition: 'background 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        if (loan.emiStatus !== 'Delayed') {
                          e.currentTarget.style.background = '#FAFAFA';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (loan.emiStatus !== 'Delayed') {
                          e.currentTarget.style.background = 'transparent';
                        }
                      }}
                    >
                      <td style={tableCellStyle}>
                        <strong style={{ color: '#1A1A1A' }}>{loan.memberName}</strong>
                      </td>
                      <td style={tableCellStyle}>
                        <span style={badgeStyle('#616161')}>{loan.role}</span>
                      </td>
                      <td style={tableCellStyle}>
                        <strong>{formatCurrency(loan.loanAmount)}</strong>
                      </td>
                      <td style={tableCellStyle}>
                        <span style={badgeStyle(getBadgeColor(loan.loanStatus))}>
                          {loan.loanStatus}
                        </span>
                      </td>
                      <td style={tableCellStyle}>
                        <span style={badgeStyle(getBadgeColor(loan.emiStatus))}>
                          {loan.emiStatus}
                        </span>
                      </td>
                      <td style={tableCellStyle}>{loan.loanDate}</td>
                      <td style={tableCellStyle}>
                        <button style={{
                          padding: '0.5rem 1rem',
                          background: 'transparent',
                          border: '1px solid #D84315',
                          borderRadius: '6px',
                          color: '#D84315',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#D84315';
                          e.currentTarget.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = '#D84315';
                        }}>
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          <InfoCard 
            title="Loan Decision Process"
            content={[
              'Step 1: Review member\'s savings history and attendance',
              'Step 2: Verify loan purpose and amount requested',
              'Step 3: Group voting and decision',
              'Step 4: Set EMI schedule and track payments'
            ]}
          />
          <InfoCard 
            title="EMI Tracking Tips"
            content={[
              '• Send reminders 3 days before EMI due date',
              '• Follow up immediately on delayed payments',
              '• Document all payment transactions',
              '• Review loan portfolio monthly'
            ]}
          />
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

// Helper Components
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
      marginBottom: '0.5rem',
      letterSpacing: '-0.02em'
    }}>
      {value}
    </div>
    <div style={{
      color: '#9E9E9E',
      fontSize: '0.95rem',
      fontWeight: '500'
    }}>
      {label}
    </div>
  </div>
);

const InfoCard: React.FC<{ title: string; content: string[] }> = ({ title, content }) => (
  <div style={{
    background: 'white',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
  }}>
    <h4 style={{
      fontSize: '1.15rem',
      fontWeight: '700',
      color: '#1A1A1A',
      marginBottom: '1rem'
    }}>
      {title}
    </h4>
    <div style={{ color: '#616161', lineHeight: '1.8' }}>
      {content.map((line, index) => (
        <div key={index} style={{ marginBottom: '0.5rem' }}>{line}</div>
      ))}
    </div>
  </div>
);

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

const badgeStyle = (color: string): React.CSSProperties => ({
  padding: '0.4rem 0.8rem',
  borderRadius: '6px',
  fontSize: '0.85rem',
  fontWeight: '600',
  background: `${color}20`,
  color: color
});

export default Loans;