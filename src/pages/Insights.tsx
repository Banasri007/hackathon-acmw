import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

interface HealthData {
  shgName: string;
  healthScore: number;
  attendance: number;
  emiOnTime: number;
  rank: number;
}

interface InsightsProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Insights: React.FC<InsightsProps> = ({ shgName = 'Loading...', onNavigate }) => {
  const [currentHealth, setCurrentHealth] = useState({
    score: 86,
    attendance: 87,
    emiOnTime: 85,
    status: 'Good'
  });

  const [allSHGs, setAllSHGs] = useState<HealthData[]>([]);

  useEffect(() => {
    setAllSHGs([
      { shgName: 'Pragati SHG', healthScore: 89, attendance: 92, emiOnTime: 86, rank: 1 },
      { shgName: 'Shakti SHG', healthScore: 86, attendance: 87, emiOnTime: 85, rank: 2 },
      { shgName: 'Unnati SHG', healthScore: 84, attendance: 85, emiOnTime: 83, rank: 3 }
    ]);
  }, []);

  const getHealthStatus = (score: number): { label: string; color: string } => {
    if (score >= 90) return { label: 'Excellent', color: '#00897B' };
    if (score >= 80) return { label: 'Good', color: '#0277BD' };
    if (score >= 70) return { label: 'Fair', color: '#FFA726' };
    return { label: 'Needs Attention', color: '#D84315' };
  };

  return (
    <div style={{
      fontFamily: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex',
      minHeight: '100vh',
      background: '#F5F5F5'
    }}>
      <Sidebar activePage="insights" shgName={shgName} onNavigate={onNavigate} />

      <main style={{ flex: 1, marginLeft: '280px', padding: '3rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Insights & Health Scores
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#616161' }}>
            AI-powered analysis of SHG performance and health
          </p>
        </div>

        {/* Current SHG Health Score */}
        <div style={{
          background: 'white',
          padding: '3rem 2rem',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
          marginBottom: '2rem'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: '#1A1A1A',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            Your SHG Health Score
          </h3>

          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              fontSize: '5rem',
              fontWeight: '800',
              color: '#D84315',
              marginBottom: '1rem',
              lineHeight: '1'
            }}>
              {currentHealth.score}
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <span style={{
                padding: '0.6rem 1.5rem',
                borderRadius: '25px',
                fontSize: '1rem',
                fontWeight: '600',
                background: `${getHealthStatus(currentHealth.score).color}20`,
                color: getHealthStatus(currentHealth.score).color
              }}>
                {currentHealth.status}
              </span>
            </div>
            <div style={{
              height: '24px',
              background: '#E0E0E0',
              borderRadius: '12px',
              overflow: 'hidden',
              maxWidth: '400px',
              margin: '0 auto'
            }}>
              <div style={{
                height: '100%',
                width: `${currentHealth.score}%`,
                background: 'linear-gradient(90deg, #D84315, #FFA726)',
                borderRadius: '12px',
                transition: 'width 1s ease'
              }} />
            </div>
            <p style={{ color: '#616161', marginTop: '1.5rem', fontSize: '0.95rem' }}>
              Health Score = (Average Attendance + % On-Time EMI) / 2
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              textAlign: 'center',
              padding: '2rem',
              background: '#FAFAFA',
              borderRadius: '12px'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: '#00897B',
                marginBottom: '0.5rem'
              }}>
                {currentHealth.attendance}%
              </div>
              <div style={{ color: '#616161' }}>Attendance Rate</div>
            </div>
            <div style={{
              textAlign: 'center',
              padding: '2rem',
              background: '#FAFAFA',
              borderRadius: '12px'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: '#00897B',
                marginBottom: '0.5rem'
              }}>
                {currentHealth.emiOnTime}%
              </div>
              <div style={{ color: '#616161' }}>On-Time EMI %</div>
            </div>
          </div>
        </div>

        {/* All SHGs Ranking */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
          overflow: 'hidden',
          marginBottom: '2rem'
        }}>
          <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #E0E0E0' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1A1A1A' }}>
              All SHGs Health Ranking
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  <th style={tableHeaderStyle}>Rank</th>
                  <th style={tableHeaderStyle}>SHG Name</th>
                  <th style={tableHeaderStyle}>Health Score</th>
                  <th style={tableHeaderStyle}>Attendance</th>
                  <th style={tableHeaderStyle}>On-Time EMI</th>
                  <th style={tableHeaderStyle}>Status</th>
                </tr>
              </thead>
              <tbody>
                {allSHGs.map((shg) => {
                  const status = getHealthStatus(shg.healthScore);
                  return (
                    <tr key={shg.rank} style={{
                      borderBottom: '1px solid #F0F0F0',
                      background: shg.shgName === shgName ? '#FFF8E1' : 'transparent',
                      transition: 'background 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (shg.shgName !== shgName) {
                        e.currentTarget.style.background = '#FAFAFA';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (shg.shgName !== shgName) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}>
                      <td style={tableCellStyle}>
                        <strong style={{
                          fontSize: '1.25rem',
                          color: shg.rank === 1 ? '#FFA726' : '#424242'
                        }}>
                          {shg.rank === 1 ? '🥇' : shg.rank === 2 ? '🥈' : shg.rank === 3 ? '🥉' : shg.rank}
                        </strong>
                      </td>
                      <td style={tableCellStyle}>
                        <strong style={{ color: '#1A1A1A' }}>{shg.shgName}</strong>
                      </td>
                      <td style={tableCellStyle}>
                        <strong style={{ fontSize: '1.25rem', color: status.color }}>
                          {shg.healthScore}
                        </strong>
                      </td>
                      <td style={tableCellStyle}>{shg.attendance}%</td>
                      <td style={tableCellStyle}>{shg.emiOnTime}%</td>
                      <td style={tableCellStyle}>
                        <span style={{
                          padding: '0.4rem 0.8rem',
                          borderRadius: '6px',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          background: `${status.color}20`,
                          color: status.color
                        }}>
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Analysis & Recommendations */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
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
              Risk Analysis
            </h4>
            <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#616161', lineHeight: '1.8' }}>
              <li>2 members with delayed EMI payments</li>
              <li>Attendance slightly below target (87% vs 90%)</li>
              <li>Strong savings trend - minimal risk</li>
            </ul>
          </div>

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
              Recommendations
            </h4>
            <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#616161', lineHeight: '1.8' }}>
              <li>Follow up with members on delayed EMIs</li>
              <li>Implement attendance incentive program</li>
              <li>Schedule financial literacy workshop</li>
            </ul>
          </div>
        </div>

        {/* Health Score Legend */}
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
            marginBottom: '1.5rem'
          }}>
            Health Score Guide
          </h4>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              { label: 'Excellent', range: '90 and above', description: 'Outstanding performance', color: '#00897B' },
              { label: 'Good', range: '80-89', description: 'Strong performance', color: '#0277BD' },
              { label: 'Fair', range: '70-79', description: 'Room for improvement', color: '#FFA726' },
              { label: 'Needs Attention', range: 'Below 70', description: 'Immediate action required', color: '#D84315' }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <span style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  background: `${item.color}20`,
                  color: item.color,
                  minWidth: '150px',
                  textAlign: 'center'
                }}>
                  {item.label}
                </span>
                <span style={{ color: '#616161' }}>
                  {item.range} - {item.description}
                </span>
              </div>
            ))}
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

export default Insights;