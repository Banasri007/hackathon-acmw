// In-memory storage for meetings and notifications
// In production, use a database

let meetings = [];
let notifications = [];

/**
 * Get all meetings for an SHG
 */
export function getMeetingsBySHG(shgName) {
  return meetings.filter(m => m.shgName === shgName);
}

/**
 * Create a new meeting
 */
export function createMeeting(meetingData) {
  const meeting = {
    id: `meeting-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...meetingData,
    createdAt: new Date().toISOString(),
    status: 'Upcoming'
  };
  meetings.push(meeting);
  return meeting;
}

/**
 * Get all notifications for a user (by SHG)
 */
export function getNotificationsBySHG(shgName) {
  return notifications
    .filter(n => n.shgName === shgName)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/**
 * Create a notification
 */
export function createNotification(notificationData) {
  const notification = {
    id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...notificationData,
    createdAt: new Date().toISOString(),
    read: false
  };
  notifications.push(notification);
  return notification;
}

/**
 * Mark notification as read
 */
export function markNotificationAsRead(notificationId) {
  const notification = notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.read = true;
  }
  return notification;
}

/**
 * Create meeting notification for all members in SHG
 */
export function createMeetingNotifications(meeting, shgMembers) {
  const notifications = [];
  
  // Create notification for all members
  shgMembers.forEach(member => {
    try {
      // Handle both memberID and id fields
      const memberId = member.memberID || member.id;
      if (memberId) {
        notifications.push(createNotification({
          shgName: meeting.shgName,
          memberID: memberId,
          type: 'info',
          title: 'New Meeting Scheduled',
          message: `A new meeting "${meeting.title}" has been scheduled for ${meeting.date} at ${meeting.time}.`,
          meetingId: meeting.id
        }));
      }
    } catch (error) {
      console.error('Error creating notification for member:', error);
    }
  });
  
  return notifications;
}

