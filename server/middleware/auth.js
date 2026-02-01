// Simple session management (in-memory)
// In production, use proper session storage like Redis or database

const sessions = new Map(); // sessionId -> { memberID, shgName, role, expiresAt }

// Generate session ID
function generateSessionId() {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

// Create session
export function createSession(member) {
  const sessionId = generateSessionId();
  const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours
  
  sessions.set(sessionId, {
    memberID: member.memberID,
    shgName: member.shgName,
    role: member.role,
    name: member.name,
    expiresAt
  });
  
  // Clean up expired sessions periodically
  cleanupExpiredSessions();
  
  return sessionId;
}

// Get session
export function getSession(sessionId) {
  if (!sessionId) return null;
  
  const session = sessions.get(sessionId);
  if (!session) return null;
  
  // Check if expired
  if (Date.now() > session.expiresAt) {
    sessions.delete(sessionId);
    return null;
  }
  
  return session;
}

// Delete session
export function deleteSession(sessionId) {
  if (sessionId) {
    sessions.delete(sessionId);
  }
}

// Cleanup expired sessions
function cleanupExpiredSessions() {
  const now = Date.now();
  for (const [sessionId, session] of sessions.entries()) {
    if (now > session.expiresAt) {
      sessions.delete(sessionId);
    }
  }
}

// Authentication middleware
export function requireAuth(req, res, next) {
  const sessionId = req.headers['x-session-id'];
  
  if (!sessionId) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  const session = getSession(sessionId);
  if (!session) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
  
  // Attach user info to request
  req.user = session;
  next();
}

// Optional auth - doesn't fail if not authenticated
export function optionalAuth(req, res, next) {
  const sessionId = req.headers['x-session-id'];
  
  if (sessionId) {
    const session = getSession(sessionId);
    if (session) {
      req.user = session;
    }
  }
  
  next();
}

