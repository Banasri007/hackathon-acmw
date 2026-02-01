import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

interface SHGReport {
  shgName: string;
  members: number;
  totalSavings: number;
  activeLoans: number;
  avgAttendance: number;
  healthScore: number;
}

interface ReportsProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Reports: React.FC<ReportsProps> = ({ shgName = 'Loading...', onNavigate }) => {
  const [currentReport, setCurrentReport] = useState({
    members: 20,
    savings: 125000,
    loans: 8,
    attendance: 87,
    avgSavingsPerMember: 6250,
    emiOnTimeRate: 85
  });

  const [allSHGs, setAllSHGs] = useState<SHGReport[]>([]);

  useEffect(() => {
    setAllSHGs([
      {
        shgName: 'Shakti SHG',
        members: 20,
        totalSavings: 125000,
        activeLoans: 8,
        avgAttendance: 87,
        healthScore: 86
      },
      {
        shgName: 'Pragati SHG',
        members: 18,
        totalSavings: 110000,
        activeLoans: 6,
        avgAttendance: 92,
        healthScore: 89
      },
      {
        shgName: 'Unnati SHG',
        members: 22,
        totalSavings: 140000,
        activeLoans: 10,
        avgAttendance: 85,
        healthScore: 84
      }
    ]);
  }, []);

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getHealthColor = (score: number): string => {
    if (score >= 90) return '#00897B';
    if (score >= 80) return '#0277BD';
    if (score >= 70) return '#FFA726';
    return '#D84315';
  };

  return (
    <div style={{
      fontFamily: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex',
      minHeight: '100vh',
      background: '#F5F5F5'
    }}>
      <Sidebar activePage="reports" shgName={shgName} onNavigate={onNavigate} />

      <main style={{ flex: 1, marginLeft: '280px', padding: '3rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Reports & Analytics
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#616161' }}>
            Comprehensive reports for all SHGs
          </p>
        </div>

        {/* Current SHG Report */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            background: 'white',
            padding: '1.5rem 2rem',
            borderRadius: '16px 16px 0 0',
            borderBottom: '1px solid #E0E0E0'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1A1A1A'
            }}>
              Current SHG Report: <span style={{ color: '#D84315' }}>{shgName}</span>
            </h3>
          </div>

          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '0 0 16px 16px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <StatCard icon="👥" value={currentReport.members} label="Total Members" />
              <StatCard icon="💰" value={formatCurrency(currentReport.savings)} label="Total Savings" />
              <StatCard icon="📋" value={currentReport.loans} label="Active Loans" />
              <StatCard icon="📊" value={`${currentReport.attendance}%`} label="Avg Attendance" />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '1rem', color: '#1A1A1A' }}>
                  Financial Metrics
                </h4>
                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid #E0E0E0'
                  }}>
                    <span style={{ color: '#616161' }}>Avg Savings/Member</span>
                    <strong>{formatCurrency(currentReport.avgSavingsPerMember)}</strong>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.75rem 0'
                  }}>
                    <span style={{ color: '#616161' }}>EMI On-Time Rate</span>
                    <strong>{currentReport.emiOnTimeRate}%</strong>
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '1rem', color: '#1A1A1A' }}>
                  Member Breakdown by Role
                </h4>
                <div style={{ color: '#616161', lineHeight: '1.8' }}>
                  <div>President: 1</div>
                  <div>Treasurer: 1</div>
                  <div>Secretary: 1</div>
                  <div>Members: 17</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All SHGs Comparison */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
          overflow: 'hidden',
          marginBottom: '2rem'
        }}>
          <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #E0E0E0' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1A1A1A' }}>
              All SHGs Comparison
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  <th style={tableHeaderStyle}>SHG Name</th>
                  <th style={tableHeaderStyle}>Members</th>
                  <th style={tableHeaderStyle}>Total Savings</th>
                  <th style={tableHeaderStyle}>Active Loans</th>
                  <th style={tableHeaderStyle}>Avg Attendance</th>
                  <th style={tableHeaderStyle}>Health Score</th>
                </tr>
              </thead>
              <tbody>
                {allSHGs.map((shg, index) => (
                  <tr key={index} style={{
                    borderBottom: '1px solid #F0F0F0',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <td style={tableCellStyle}>
                      <strong style={{ color: '#1A1A1A' }}>{shg.shgName}</strong>
                    </td>
                    <td style={tableCellStyle}>{shg.members}</td>
                    <td style={tableCellStyle}>
                      <strong>{formatCurrency(shg.totalSavings)}</strong>
                    </td>
                    <td style={tableCellStyle}>{shg.activeLoans}</td>
                    <td style={tableCellStyle}>{shg.avgAttendance}%</td>
                    <td style={tableCellStyle}>
                      <span style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: '6px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        background: `${getHealthColor(shg.healthScore)}20`,
                        color: getHealthColor(shg.healthScore)
                      }}>
                        {shg.healthScore}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Export Section */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
        }}>
          <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem', color: '#1A1A1A' }}>
            Report Export
          </h4>
          <p style={{ color: '#616161', marginBottom: '1.5rem' }}>
            Generate and download comprehensive reports for record-keeping and analysis.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #D84315, #FF6F00)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => alert('PDF export feature coming soon!')}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              Export as PDF
            </button>
            <button style={{
              padding: '1rem 2rem',
              background: 'transparent',
              color: '#D84315',
              border: '2px solid #D84315',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => alert('Excel export feature coming soon!')}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#D84315';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#D84315';
            }}>
              Export as Excel
            </button>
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

const StatCard: React.FC<{ icon: string; value: string | number; label: string }> = ({ icon, value, label }) => (
  <div style={{
    background: '#FAFAFA',
    padding: '1.5rem',
    borderRadius: '12px',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{icon}</div>
    <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#1A1A1A', marginBottom: '0.25rem' }}>
      {value}
    </div>
    <div style={{ color: '#616161', fontSize: '0.9rem' }}>
      {label}
    </div>
  </div>
);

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

export default Reports;