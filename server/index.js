import express from 'express';
import cors from 'cors';
import { parseCSVData, getMembers, getMemberById, getMembersBySHG, getLoans, getDashboardStats, getAllSHGs, authenticateMember } from './data/parser.js';
import { createSession, getSession, deleteSession, requireAuth, optionalAuth } from './middleware/auth.js';
import { getMeetingsBySHG, createMeeting, getNotificationsBySHG, createMeetingNotifications, markNotificationAsRead } from './data/meetings.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());

// Parse CSV data on server start
let membersData = [];
let isDataLoaded = false;

const loadData = () => {
  try {
    membersData = parseCSVData();
    isDataLoaded = true;
    console.log(`✅ Loaded ${membersData.length} members from CSV data`);
  } catch (error) {
    console.error('❌ Error loading data:', error);
    isDataLoaded = false;
  }
};

// Load data on startup
loadData();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    dataLoaded: isDataLoaded,
    memberCount: membersData.length 
  });
});

// Authentication endpoints
app.post('/api/auth/login', (req, res) => {
  try {
    const { memberID, password } = req.body;
    
    if (!memberID || !password) {
      return res.status(400).json({ error: 'Member ID and password are required' });
    }
    
    const member = authenticateMember(membersData, memberID, password);
    
    if (!member) {
      return res.status(401).json({ error: 'Invalid member ID or password' });
    }
    
    // Create session
    const sessionId = createSession(member);
    
    res.json({
      success: true,
      sessionId,
      member: {
        id: member.id,
        memberID: member.memberID,
        name: member.name,
        shgName: member.shgName,
        role: member.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/logout', (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId;
    deleteSession(sessionId);
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/auth/verify', optionalAuth, (req, res) => {
  if (req.user) {
    res.json({
      authenticated: true,
      member: {
        memberID: req.user.memberID,
        name: req.user.name,
        shgName: req.user.shgName,
        role: req.user.role
      }
    });
  } else {
    res.json({ authenticated: false });
  }
});

// Get all members (protected - only show user's SHG)
app.get('/api/members', requireAuth, (req, res) => {
  try {
    // Only show members from the authenticated user's SHG
    const members = getMembersBySHG(membersData, req.user.shgName);
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get member by ID (protected - only if in same SHG)
app.get('/api/members/:id', requireAuth, (req, res) => {
  try {
    const member = getMemberById(membersData, req.params.id);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    // Check if member belongs to same SHG
    if (member.shgName !== req.user.shgName) {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get members by SHG name (protected - only own SHG)
app.get('/api/members/shg/:shgName', requireAuth, (req, res) => {
  try {
    // Only allow access to own SHG
    if (req.params.shgName !== req.user.shgName) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const members = getMembersBySHG(membersData, req.params.shgName);
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all loans (protected - only user's SHG)
app.get('/api/loans', requireAuth, (req, res) => {
  try {
    // Only show loans from the authenticated user's SHG
    const loans = getLoans(membersData, req.user.shgName);
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get dashboard statistics (protected - only user's SHG)
app.get('/api/dashboard/stats', requireAuth, (req, res) => {
  try {
    // Only show stats for the authenticated user's SHG
    const stats = getDashboardStats(membersData, req.user.shgName);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get current user's SHG info (protected)
app.get('/api/shgs', requireAuth, (req, res) => {
  try {
    // Only return the user's own SHG name
    res.json([req.user.shgName]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Meetings endpoints
app.get('/api/meetings', requireAuth, (req, res) => {
  try {
    const meetings = getMeetingsBySHG(req.user.shgName);
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/meetings', requireAuth, (req, res) => {
  try {
    console.log('Meeting creation request:', {
      user: req.user,
      body: req.body
    });

    // Only leaders can create meetings
    if (req.user.role === 'Member') {
      return res.status(403).json({ error: 'Only leaders can schedule meetings' });
    }
    
    const { title, date, time, agenda, location } = req.body;
    
    if (!title || !date || !time) {
      return res.status(400).json({ error: 'Title, date, and time are required' });
    }
    
    const meeting = createMeeting({
      shgName: req.user.shgName,
      title,
      date,
      time,
      agenda: agenda || [],
      location: location || '',
      createdBy: req.user.memberID,
      createdByName: req.user.name
    });
    
    // Ensure meeting object has all required fields
    if (!meeting) {
      return res.status(500).json({ error: 'Failed to create meeting' });
    }
    
    console.log('Meeting created:', meeting);
    
    // Create notifications for all members in the SHG
    try {
      const shgMembers = getMembersBySHG(membersData, req.user.shgName);
      console.log('SHG members found:', shgMembers.length);
      if (shgMembers && shgMembers.length > 0) {
        const notifs = createMeetingNotifications(meeting, shgMembers);
        console.log('Notifications created:', notifs.length);
      }
    } catch (notifError) {
      console.error('Error creating notifications:', notifError);
      // Continue even if notifications fail - meeting is still created
    }
    
    res.status(201).json(meeting);
  } catch (error) {
    console.error('Error in meeting creation endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to create meeting' });
  }
});

// Notifications endpoints
app.get('/api/notifications', requireAuth, (req, res) => {
  try {
    const notifications = getNotificationsBySHG(req.user.shgName);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/notifications/:id/read', requireAuth, (req, res) => {
  try {
    const notification = markNotificationAsRead(req.params.id);
    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});

export default app;

