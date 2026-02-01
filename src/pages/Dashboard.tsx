import React, { useState, useEffect } from 'react';
import { fetchDashboardStats, fetchLoans, fetchMembers } from '../utils/api';

// Type Definitions
interface StatCard {
  icon: string;
  value: string | number;
  label: string;
  id: string;
}

interface Activity {
  id: string;
  type: 'loan' | 'savings' | 'meeting' | 'member';
  message: string;
  timestamp: string;
  icon: string;
}

interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'danger';
  message: string;
}

interface SHGStats {
  totalMembers: number;
  totalSavings: number;
  activeLoans: number;
  avgAttendance: number;
}

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

// Props
interface DashboardProps {
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  shgName = 'Loading...', 
  onNavigate 
}) => {
  const [stats, setStats] = useState<SHGStats>({
    totalMembers: 0,
    totalSavings: 0,
    activeLoans: 0,
    avgAttendance: 0
  });

  const [activities, setActivities] = useState<Activity[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentSHG, setCurrentSHG] = useState<string>(shgName);

  const navItems: NavItem[] = [
    { label: 'Dashboard', href: 'dashboard.html', active: true },
    { label: 'Members', href: 'members.html' },
    { label: 'Savings & Attendance', href: 'savings.html' },
    { label: 'Loans', href: 'loans.html' },
    { label: 'Meetings', href: 'meetings.html' },
    { label: 'Notifications', href: 'notifications.html' },
    { label: 'Reports', href: 'reports.html' },
    { label: 'Insights', href: 'insights.html' },
    { label: 'Switch SHG', href: 'shg-select.html' },
    { label: 'Logout', href: 'index.html' }
  ];

  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true);
      
      try {
        // Fetch dashboard statistics
        const dashboardStats = await fetchDashboardStats();
        setStats(dashboardStats);

        // Fetch loans to generate activities and alerts
        const loans = await fetchLoans();
        const delayedLoans = loans.filter(loan => loan.emiStatus === 'Delayed');
        
        // Generate activities from recent loans
        const recentLoans = loans
          .filter(loan => loan.loanStatus === 'Active')
          .slice(0, 2)
          .map((loan, index) => ({
            id: `loan-${loan.id}`,
            type: 'loan' as const,
            message: `Loan active for ${loan.memberName} - ₹${loan.loanAmount.toLocaleString('en-IN')}`,
            timestamp: index === 0 ? '2 hours ago' : '1 day ago',
            icon: '📋'
          }));

        // Generate savings activity
        const savingsActivity = {
          id: 'savings-1',
          type: 'savings' as const,
          message: `Total savings: ₹${dashboardStats.totalSavings.toLocaleString('en-IN')}`,
          timestamp: '1 day ago',
          icon: '💰'
        };

        // Generate meeting activity
        const meetingActivity = {
          id: 'meeting-1',
          type: 'meeting' as const,
          message: `Monthly meeting completed with ${dashboardStats.avgAttendance}% average attendance`,
          timestamp: '3 days ago',
          icon: '📅'
        };

        // Generate member activity
        const memberActivity = {
          id: 'member-1',
          type: 'member' as const,
          message: `Total of ${dashboardStats.totalMembers} members in the SHG`,
          timestamp: '5 days ago',
          icon: '👥'
        };

        setActivities([...recentLoans, savingsActivity, meetingActivity, memberActivity]);

        // Generate alerts for delayed EMI payments
        if (delayedLoans.length > 0) {
          setAlerts([
            {
              id: '1',
              type: 'warning' as const,
              message: `${delayedLoans.length} member${delayedLoans.length > 1 ? 's' : ''} have delayed EMI payments. Please follow up.`
            }
          ]);
        } else {
          setAlerts([]);
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        // Set default/fallback data on error
        setStats({
          totalMembers: 0,
          totalSavings: 0,
          activeLoans: 0,
          avgAttendance: 0
        });
        setAlerts([
          {
            id: 'error',
            type: 'danger' as const,
            message: 'Failed to load dashboard data. Please try again later.'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const handleNavigation = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
    } else {
      window.location.href = href;
    }
  };

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getAlertColor = (type: Alert['type']): string => {
    const colors = {
      warning: '#FFA726',
      info: '#0277BD',
      success: '#00897B',
      danger: '#D84315'
    };
    return colors[type];
  };

  return (
    <div style={{
      fontFamily: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex',
      minHeight: '100vh',
      background: '#F5F5F5'
    }}>
      {/* Sidebar */}
      <aside style={{
        width: '280px',
        background: 'linear-gradient(180deg, #1A1A1A 0%, #2A2A2A 100%)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Logo */}
        <div style={{
          padding: '2rem 1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <a 
            href="dashboard.html" 
            onClick={(e) => {
              e.preventDefault();
              handleNavigation('dashboard.html');
            }}
            style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #FFA726, #FF6F00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textDecoration: 'none',
              letterSpacing: '-0.02em'
            }}
          >
            SHG Platform
          </a>
        </div>

        {/* User Profile */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #D84315, #FFA726)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '1rem',
            boxShadow: '0 4px 12px rgba(216, 67, 21, 0.3)'
          }}>
            S
          </div>
          <div style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '0.25rem'
          }}>
            {currentSHG}
          </div>
          <div style={{
            fontSize: '0.85rem',
            color: 'rgba(255, 255, 255, 0.6)'
          }}>
            Self-Help Group
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '1rem 0' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.href);
                  }}
                  style={{
                    display: 'block',
                    padding: '0.875rem 1.5rem',
                    color: item.active ? 'white' : 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: item.active ? '600' : '500',
                    background: item.active ? 'linear-gradient(90deg, rgba(216, 67, 21, 0.2), transparent)' : 'transparent',
                    borderLeft: item.active ? '4px solid #FFA726' : '4px solid transparent',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    if (!item.active) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = 'white';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!item.active) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{
        flex: 1,
        marginLeft: '280px',
        padding: '3rem',
        maxWidth: '1400px'
      }}>
        {/* Page Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '0.5rem',
            letterSpacing: '-0.02em'
          }}>
            Dashboard
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: '#616161'
          }}>
            Overview of your SHG's performance and activities
          </p>
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            {alerts.map(alert => (
              <div
                key={alert.id}
                style={{
                  padding: '1.25rem 1.5rem',
                  background: '#1A1A1A',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  borderLeft: `4px solid ${getAlertColor(alert.type)}`,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                  marginBottom: '1rem'
                }}
              >
                <strong style={{ color: getAlertColor(alert.type), marginRight: '0.5rem' }}>
                  ⚠
                </strong>
                {alert.message}
              </div>
            ))}
          </div>
        )}

        {/* Statistics Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <StatCardComponent
            icon="👥"
            value={stats.totalMembers}
            label="Total Members"
            isLoading={isLoading}
          />
          <StatCardComponent
            icon="💰"
            value={formatCurrency(stats.totalSavings)}
            label="Total Savings"
            isLoading={isLoading}
          />
          <StatCardComponent
            icon="📋"
            value={stats.activeLoans}
            label="Active Loans"
            isLoading={isLoading}
          />
          <StatCardComponent
            icon="📊"
            value={`${stats.avgAttendance}%`}
            label="Avg Attendance"
            isLoading={isLoading}
          />
        </div>

        {/* Content Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Quick Actions */}
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '16px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#1A1A1A'
            }}>
              Quick Actions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'View All Members', href: 'members.html' },
                { label: 'Manage Loans', href: 'loans.html' },
                { label: 'Generate Reports', href: 'reports.html' }
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleNavigation(action.href)}
                  style={{
                    padding: '1rem',
                    background: 'transparent',
                    border: '2px solid #D84315',
                    borderRadius: '12px',
                    color: '#D84315',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#D84315';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#D84315';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '16px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#1A1A1A'
            }}>
              Recent Activities
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {isLoading ? (
                <p style={{ color: '#9E9E9E' }}>Loading activities...</p>
              ) : (
                activities.map(activity => (
                  <div
                    key={activity.id}
                    style={{
                      padding: '1rem',
                      background: '#FAFAFA',
                      borderRadius: '8px',
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'start'
                    }}
                  >
                    <div style={{ fontSize: '1.5rem' }}>{activity.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        color: '#1A1A1A',
                        fontSize: '0.95rem',
                        marginBottom: '0.25rem'
                      }}>
                        {activity.message}
                      </div>
                      <div style={{
                        color: '#9E9E9E',
                        fontSize: '0.85rem'
                      }}>
                        {activity.timestamp}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* About Section */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: '#1A1A1A'
          }}>
            About This Platform
          </h3>
          <p style={{
            color: '#616161',
            lineHeight: '1.8',
            fontSize: '1rem'
          }}>
            This digital platform helps Self-Help Groups manage their operations efficiently. 
            Track member information, monitor savings and loans, record meetings, and generate 
            insights to strengthen your group's financial health.
          </p>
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

// Stat Card Component
interface StatCardProps {
  icon: string;
  value: string | number;
  label: string;
  isLoading: boolean;
}

const StatCardComponent: React.FC<StatCardProps> = ({ icon, value, label, isLoading }) => {
  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '16px',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.06)';
    }}>
      <div style={{
        fontSize: '2.5rem',
        marginBottom: '1rem'
      }}>
        {icon}
      </div>
      <div style={{
        fontSize: '2rem',
        fontWeight: '800',
        color: '#1A1A1A',
        marginBottom: '0.5rem',
        letterSpacing: '-0.02em'
      }}>
        {isLoading ? '...' : value}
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
};

export default Dashboard;