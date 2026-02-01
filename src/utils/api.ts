// API utility functions for SHG Platform

const API_BASE_URL = '/api';

// Get session ID from localStorage
function getSessionId(): string | null {
  return localStorage.getItem('sessionId');
}

// Create headers with session ID
function getAuthHeaders(): HeadersInit {
  const sessionId = getSessionId();
  const headers: HeadersInit = {
    'Content-Type': 'application/json'
  };
  if (sessionId) {
    headers['x-session-id'] = sessionId;
  }
  return headers;
}

export interface Member {
  id: string;
  memberID: string;
  name: string;
  age: number;
  shgName: string;
  role: string;
  attendance: number;
  savings: number;
  loanStatus: string;
  loanAmount: number;
  emiStatus: string;
  joinDate: string;
}

export interface Loan {
  id: string;
  memberID: string;
  memberName: string;
  role: string;
  loanAmount: number;
  loanStatus: string;
  emiStatus: string;
  loanDate: string;
  shgName: string;
}

export interface DashboardStats {
  totalMembers: number;
  totalSavings: number;
  activeLoans: number;
  avgAttendance: number;
}

/**
 * Fetch all members (automatically filtered by user's SHG)
 */
export async function fetchMembers(): Promise<Member[]> {
  const response = await fetch(`${API_BASE_URL}/members`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentication required. Please login again.');
    }
    throw new Error(`Failed to fetch members: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Fetch a single member by ID (only if in same SHG)
 */
export async function fetchMemberById(id: string): Promise<Member> {
  const response = await fetch(`${API_BASE_URL}/members/${id}`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentication required. Please login again.');
    }
    if (response.status === 403) {
      throw new Error('Access denied');
    }
    throw new Error(`Failed to fetch member: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Fetch all loans (automatically filtered by user's SHG)
 */
export async function fetchLoans(): Promise<Loan[]> {
  const response = await fetch(`${API_BASE_URL}/loans`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentication required. Please login again.');
    }
    throw new Error(`Failed to fetch loans: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Fetch dashboard statistics (automatically filtered by user's SHG)
 */
export async function fetchDashboardStats(): Promise<DashboardStats> {
  const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentication required. Please login again.');
    }
    throw new Error(`Failed to fetch dashboard stats: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Health check
 */
export async function checkHealth(): Promise<{ status: string; dataLoaded: boolean; memberCount: number }> {
  const response = await fetch(`${API_BASE_URL}/health`);
  if (!response.ok) {
    throw new Error(`Health check failed: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Login
 */
export async function login(memberID: string, password: string): Promise<{ sessionId: string; member: any }> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ memberID, password })
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Login failed');
  }
  return response.json();
}

/**
 * Logout
 */
export async function logout(sessionId: string): Promise<void> {
  await fetch(`${API_BASE_URL}/auth/logout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-session-id': sessionId
    },
    body: JSON.stringify({ sessionId })
  });
}

export interface Meeting {
  id: string;
  shgName: string;
  title: string;
  date: string;
  time: string;
  agenda: string[];
  location?: string;
  status: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  shgName: string;
  memberID?: string;
  type: 'warning' | 'info' | 'success';
  title: string;
  message: string;
  meetingId?: string;
  createdAt: string;
  read: boolean;
}

/**
 * Fetch meetings (automatically filtered by user's SHG)
 */
export async function fetchMeetings(): Promise<Meeting[]> {
  const response = await fetch(`${API_BASE_URL}/meetings`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentication required. Please login again.');
    }
    throw new Error(`Failed to fetch meetings: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Create a new meeting (leaders only)
 */
export async function createMeeting(meetingData: {
  title: string;
  date: string;
  time: string;
  agenda?: string[];
  location?: string;
}): Promise<Meeting> {
  try {
    const response = await fetch(`${API_BASE_URL}/meetings`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(meetingData)
    });

    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('Non-JSON response:', text.substring(0, 500));
      throw new Error('Server returned an invalid response. Please check the console for details.');
    }

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication required. Please login again.');
      }
      if (response.status === 403) {
        throw new Error('Only leaders can schedule meetings');
      }
      const error = await response.json();
      throw new Error(error.error || 'Failed to create meeting');
    }
    
    return await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('Server returned invalid data. Please ensure the backend server is running.');
    }
    throw error;
  }
}

/**
 * Fetch notifications (automatically filtered by user's SHG)
 */
export async function fetchNotifications(): Promise<Notification[]> {
  const response = await fetch(`${API_BASE_URL}/notifications`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentication required. Please login again.');
    }
    throw new Error(`Failed to fetch notifications: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Mark notification as read
 */
export async function markNotificationRead(notificationId: string): Promise<Notification> {
  const response = await fetch(`${API_BASE_URL}/notifications/${notificationId}/read`, {
    method: 'POST',
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    throw new Error(`Failed to mark notification as read: ${response.statusText}`);
  }
  return response.json();
}

