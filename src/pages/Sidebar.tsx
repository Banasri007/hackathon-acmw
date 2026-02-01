import React from 'react';

interface NavItem {
  label: string;
  href: string;
  page: string;
}

interface SidebarProps {
  activePage: string;
  shgName?: string;
  onNavigate?: (path: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activePage, 
  shgName = 'Loading...', 
  onNavigate 
}) => {
  const navItems: NavItem[] = [
    { label: 'Dashboard', href: 'dashboard.html', page: 'dashboard' },
    { label: 'Members', href: 'members.html', page: 'members' },
    { label: 'Savings & Attendance', href: 'savings.html', page: 'savings' },
    { label: 'Loans', href: 'loans.html', page: 'loans' },
    { label: 'Meetings', href: 'meetings.html', page: 'meetings' },
    { label: 'Notifications', href: 'notifications.html', page: 'notifications' },
    { label: 'Reports', href: 'reports.html', page: 'reports' },
    { label: 'Insights', href: 'insights.html', page: 'insights' },
    { label: 'Switch SHG', href: 'shg-select.html', page: 'switch' },
    { label: 'Logout', href: 'index.html', page: 'logout' }
  ];

  const handleNavigation = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
    } else {
      window.location.href = href;
    }
  };

  return (
    <aside style={{
      width: '280px',
      background: 'linear-gradient(180deg, #1A1A1A 0%, #2A2A2A 100%)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      height: '100vh',
      overflowY: 'auto',
      boxShadow: '4px 0 24px rgba(0, 0, 0, 0.1)',
      zIndex: 1000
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
            letterSpacing: '-0.02em',
            cursor: 'pointer'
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
          {shgName}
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
          {navItems.map((item, index) => {
            const isActive = activePage === item.page;
            return (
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
                    color: isActive ? 'white' : 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: isActive ? '600' : '500',
                    background: isActive ? 'linear-gradient(90deg, rgba(216, 67, 21, 0.2), transparent)' : 'transparent',
                    borderLeft: isActive ? '4px solid #FFA726' : '4px solid transparent',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = 'white';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;