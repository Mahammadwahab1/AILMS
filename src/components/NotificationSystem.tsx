import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  Bell, 
  X, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Users,
  MessageSquare,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Announcement, NotificationPopup } from '../types';
import { toast } from 'sonner@2.0.3';

// Main Notification System Component
export function NotificationSystem() {
  const { state, dispatch } = useApp();
  const { notifications, announcements, user, userRole } = state;
  
  const [activePopup, setActivePopup] = useState<NotificationPopup | null>(null);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Auto-dismiss active popup after specified time
  useAutoPopup(activePopup, () => setActivePopup(null));

  // Check for new announcements and create popups
  useEffect(() => {
    if (!user || !userRole) return;

    const unreadAnnouncements = announcements.filter(announcement => 
      announcement.isActive &&
      !announcement.readBy.includes(user.id) &&
      shouldShowToUser(announcement, userRole.role, userRole.tenantId)
    );

    unreadAnnouncements.forEach(announcement => {
      const popupId = 'popup-' + announcement.id;
      
      // Check if notification already exists to prevent duplicates
      const existingNotification = notifications.find(n => n.id === popupId);
      if (existingNotification) return;

      const popup: NotificationPopup = {
        id: popupId,
        type: 'announcement',
        title: announcement.title,
        message: announcement.content,
        urgency: mapPriorityToUrgency(announcement.priority),
        showTime: getShowTimeForPriority(announcement.priority),
        isRead: false,
        createdAt: announcement.createdAt,
        actionButton: {
          text: 'Got it',
          action: () => {
            dispatch({ 
              type: 'MARK_ANNOUNCEMENT_READ', 
              payload: { announcementId: announcement.id, userId: user.id } 
            });
            setActivePopup(null);
          }
        }
      };
      
      // Show popup immediately
      setActivePopup(popup);
      
      // Add to notification center
      dispatch({ type: 'ADD_NOTIFICATION', payload: popup });
      
      // Show toast notification as well
      toast(announcement.title, {
        description: announcement.content,
        duration: getShowTimeForPriority(announcement.priority),
      });
    });
  }, [announcements, user, userRole, notifications, dispatch]);

  const shouldShowToUser = (announcement: Announcement, userRole: string, tenantId?: string): boolean => {
    switch (announcement.targetAudience) {
      case 'all':
        return true;
      case 'students':
        return userRole === 'Student';
      case 'admins':
        return userRole === 'TenantAdmin' || userRole === 'PlatformOwner';
      case 'batch':
        // Check if user belongs to the specific batch
        return announcement.batchId ? true : false; // Simplified for demo
      default:
        return false;
    }
  };

  const mapPriorityToUrgency = (priority: string) => {
    switch (priority) {
      case 'high': return 'critical' as const;
      case 'medium': return 'high' as const;
      case 'low': return 'medium' as const;
      default: return 'medium' as const;
    }
  };

  const getShowTimeForPriority = (priority: string): number => {
    switch (priority) {
      case 'high': return 10000; // 10 seconds
      case 'medium': return 7000; // 7 seconds
      case 'low': return 5000; // 5 seconds
      default: return 7000;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'from-red-500 to-red-600';
      case 'high': return 'from-orange-500 to-orange-600';
      case 'medium': return 'from-blue-500 to-blue-600';
      case 'low': return 'from-gray-500 to-gray-600';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const getAnnouncementIcon = (type: string) => {
    switch (type) {
      case 'success': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'urgent': return AlertCircle;
      case 'info': return Info;
      default: return Info;
    }
  };

  const getAnnouncementColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-600 bg-green-50 border-green-200';
      case 'warning': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'urgent': return 'text-red-600 bg-red-50 border-red-200';
      case 'info': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <>
      {/* Notification Bell */}
      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          className="relative"
          onClick={() => setShowNotificationCenter(true)}
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 w-5 h-5 text-xs flex items-center justify-center p-0 animate-pulse"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Active Popup */}
      <AnimatePresence>
        {activePopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            className="fixed top-4 right-4 z-50 w-96"
          >
            <Card className={`glass-card border-l-4 shadow-2xl bg-gradient-to-r ${getUrgencyColor(activePopup.urgency)}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full bg-white shadow-sm`}>
                      <MessageSquare className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <CardTitle className="text-white">{activePopup.title}</CardTitle>
                      <CardDescription className="text-white/80 text-sm">
                        {new Date(activePopup.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    onClick={() => setActivePopup(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-white/90 mb-4">{activePopup.message}</p>
                {activePopup.actionButton && (
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        activePopup.actionButton?.action();
                        setActivePopup(null);
                      }}
                    >
                      {activePopup.actionButton.text}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Center Dialog */}
      <Dialog open={showNotificationCenter} onOpenChange={setShowNotificationCenter}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Center
              {unreadCount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {unreadCount} new
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              Stay updated with the latest announcements and system notifications
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2 mb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => dispatch({ type: 'CLEAR_NOTIFICATIONS' })}
              disabled={notifications.length === 0}
            >
              Clear All
            </Button>
          </div>

          <ScrollArea className="h-96">
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No notifications yet</p>
                  <p className="text-sm">You're all caught up!</p>
                </div>
              ) : (
                notifications
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onMarkRead={() => dispatch({ type: 'MARK_NOTIFICATION_READ', payload: notification.id })}
                    />
                  ))
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}

// Individual Notification Item Component
function NotificationItem({ 
  notification, 
  onMarkRead 
}: { 
  notification: NotificationPopup;
  onMarkRead: () => void;
}) {
  const getTypeIcon = () => {
    switch (notification.type) {
      case 'announcement': return MessageSquare;
      case 'system': return AlertTriangle;
      case 'achievement': return CheckCircle;
      default: return Info;
    }
  };

  const getTypeColor = () => {
    switch (notification.urgency) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'medium': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'low': return 'text-gray-600 bg-gray-50 border-gray-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const Icon = getTypeIcon();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`p-4 rounded-lg border transition-all ${
        notification.isRead ? 'opacity-60' : 'border-l-4'
      } ${getTypeColor()}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="font-medium mb-1">{notification.title}</h4>
          <p className="text-sm text-gray-700 mb-2">{notification.message}</p>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(notification.createdAt).toLocaleString()}
            </span>
            {!notification.isRead && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onMarkRead}
                className="text-xs h-6"
              >
                <Eye className="w-3 h-3 mr-1" />
                Mark Read
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Hook for creating announcements (Platform Owner use)
export function useAnnouncements() {
  const { state, dispatch } = useApp();
  
  const createAnnouncement = (announcementData: {
    title: string;
    content: string;
    type: 'info' | 'warning' | 'success' | 'urgent';
    targetAudience: 'all' | 'students' | 'admins' | 'batch';
    priority: 'low' | 'medium' | 'high';
    tenantId?: string;
    batchId?: string;
    expiresAt?: string;
  }) => {
    const newAnnouncement: Announcement = {
      id: 'ann-' + Date.now(),
      ...announcementData,
      createdAt: new Date().toISOString(),
      isActive: true,
      createdBy: state.user?.id || 'platform-owner',
      readBy: []
    };

    dispatch({ type: 'ADD_ANNOUNCEMENT', payload: newAnnouncement });
    
    // Show success toast
    toast.success('Announcement Published', {
      description: 'Your announcement has been sent to all target users.',
    });

    // TODO: Implement real-time Supabase notification
    // await supabaseClient
    //   .from('announcements')
    //   .insert([newAnnouncement])
    //   .then(() => {
    //     // Trigger real-time notification to all connected users
    //     supabaseClient.channel('announcements').send({
    //       type: 'broadcast',
    //       event: 'new_announcement',
    //       payload: newAnnouncement
    //     });
    //   });
  };

  return {
    createAnnouncement,
    announcements: state.announcements,
    notifications: state.notifications
  };
}

// Auto-dismiss popup after specified time
export function useAutoPopup(popup: NotificationPopup | null, onDismiss: () => void) {
  useEffect(() => {
    if (!popup) return;

    const timer = setTimeout(() => {
      onDismiss();
    }, popup.showTime);

    return () => clearTimeout(timer);
  }, [popup, onDismiss]);
}