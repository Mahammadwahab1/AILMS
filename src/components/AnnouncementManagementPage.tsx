import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Separator } from './ui/separator';
import { 
  Plus, 
  MessageSquare, 
  Send, 
  Edit, 
  Trash2, 
  Users, 
  Calendar, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Eye,
  Building2,
  UserCheck
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAnnouncements } from './NotificationSystem';
import { Announcement } from '../types';

export function AnnouncementManagementPage() {
  const { state, dispatch } = useApp();
  const { announcements, tenants, batches } = state;
  const { createAnnouncement } = useAnnouncements();
  
  const [isCreateAnnouncementOpen, setIsCreateAnnouncementOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  const handleCreateAnnouncement = (formData: any) => {
    createAnnouncement({
      title: formData.title,
      content: formData.content,
      type: formData.type,
      targetAudience: formData.targetAudience,
      priority: formData.priority,
      tenantId: formData.tenantId,
      batchId: formData.batchId,
      expiresAt: formData.expiresAt
    });
    
    setIsCreateAnnouncementOpen(false);
  };

  const handleDeleteAnnouncement = (announcementId: string) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      dispatch({ type: 'DELETE_ANNOUNCEMENT', payload: announcementId });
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

  const getAnnouncementBadgeVariant = (type: string) => {
    switch (type) {
      case 'success': return 'default';
      case 'warning': return 'secondary';
      case 'urgent': return 'destructive';
      case 'info': return 'outline';
      default: return 'outline';
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getTargetAudienceLabel = (announcement: Announcement) => {
    if (announcement.targetAudience === 'batch' && announcement.batchId) {
      const batch = batches.find(b => b.id === announcement.batchId);
      return `Batch: ${batch?.name || 'Unknown'}`;
    }
    
    return announcement.targetAudience.charAt(0).toUpperCase() + announcement.targetAudience.slice(1);
  };

  const getReachCount = (announcement: Announcement) => {
    switch (announcement.targetAudience) {
      case 'all':
        return tenants.reduce((total, tenant) => total + tenant.activeStudents, 0) + tenants.length;
      case 'students':
        return tenants.reduce((total, tenant) => total + tenant.activeStudents, 0);
      case 'admins':
        return tenants.length;
      case 'batch':
        const batch = batches.find(b => b.id === announcement.batchId);
        return batch?.studentIds.length || 0;
      default:
        return 0;
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl gradient-text font-bold">Announcements</h1>
            <p className="text-gray-600 mt-1">Create and manage platform-wide announcements</p>
          </div>
          
          <Dialog open={isCreateAnnouncementOpen} onOpenChange={setIsCreateAnnouncementOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600">
                <Plus className="w-4 h-4 mr-2" />
                Create Announcement
              </Button>
            </DialogTrigger>
            <CreateAnnouncementDialog onSubmit={handleCreateAnnouncement} />
          </Dialog>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Announcements</CardTitle>
              <MessageSquare className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{announcements.length}</div>
              <p className="text-xs text-muted-foreground">
                {announcements.filter(a => a.isActive).length} active
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Urgent Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {announcements.filter(a => a.type === 'urgent' && a.isActive).length}
              </div>
              <p className="text-xs text-muted-foreground">
                High priority alerts
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reach</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {announcements.reduce((total, ann) => total + getReachCount(ann), 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Users reached
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Read Rate</CardTitle>
              <Eye className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {announcements.length > 0 ? 
                  Math.round((announcements.reduce((sum, ann) => sum + ann.readBy.length, 0) / 
                  announcements.reduce((sum, ann) => sum + getReachCount(ann), 1)) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Average read rate
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Announcements Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>All Announcements</CardTitle>
              <CardDescription>
                Manage all platform announcements and their delivery status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Announcement</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Target</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Reach</TableHead>
                      <TableHead>Read Rate</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {announcements.map((announcement) => {
                      const Icon = getAnnouncementIcon(announcement.type);
                      const reachCount = getReachCount(announcement);
                      const readRate = reachCount > 0 ? Math.round((announcement.readBy.length / reachCount) * 100) : 0;
                      
                      return (
                        <TableRow key={announcement.id}>
                          <TableCell>
                            <div className="max-w-xs">
                              <div className="font-medium truncate">{announcement.title}</div>
                              <div className="text-sm text-gray-500 line-clamp-2">
                                {announcement.content}
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              <Badge variant={getAnnouncementBadgeVariant(announcement.type)} className="capitalize">
                                {announcement.type}
                              </Badge>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm">
                              <Users className="w-3 h-3" />
                              {getTargetAudienceLabel(announcement)}
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <Badge variant={getPriorityBadgeVariant(announcement.priority)} className="capitalize">
                              {announcement.priority}
                            </Badge>
                          </TableCell>
                          
                          <TableCell>
                            <div className="text-sm font-medium">
                              {reachCount.toLocaleString()}
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-medium">
                                {readRate}%
                              </div>
                              <div className="text-xs text-gray-500">
                                ({announcement.readBy.length}/{reachCount})
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Calendar className="w-3 h-3" />
                              {new Date(announcement.createdAt).toLocaleDateString()}
                            </div>
                          </TableCell>
                          
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedAnnouncement(announcement)}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteAnnouncement(announcement.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {announcements.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No announcements yet</p>
                  <p className="text-sm">Create your first announcement to reach your users</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

// Create Announcement Dialog Component
function CreateAnnouncementDialog({ onSubmit }: { onSubmit: (data: any) => void }) {
  const { state } = useApp();
  const { tenants, batches } = state;
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'info',
    targetAudience: 'all',
    priority: 'medium',
    tenantId: '',
    batchId: '',
    expiresAt: ''
  });

  const [previewReach, setPreviewReach] = useState(0);

  // Calculate estimated reach based on target audience
  React.useEffect(() => {
    let reach = 0;
    
    switch (formData.targetAudience) {
      case 'all':
        reach = tenants.reduce((total, tenant) => total + tenant.activeStudents, 0) + tenants.length;
        break;
      case 'students':
        reach = tenants.reduce((total, tenant) => total + tenant.activeStudents, 0);
        break;
      case 'admins':
        reach = tenants.length;
        break;
      case 'batch':
        const batch = batches.find(b => b.id === formData.batchId);
        reach = batch?.studentIds.length || 0;
        break;
      default:
        reach = 0;
    }
    
    setPreviewReach(reach);
  }, [formData.targetAudience, formData.batchId, tenants, batches]);

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      title: '',
      content: '',
      type: 'info',
      targetAudience: 'all',
      priority: 'medium',
      tenantId: '',
      batchId: '',
      expiresAt: ''
    });
  };

  return (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Create New Announcement
        </DialogTitle>
        <DialogDescription>
          Send important updates and notifications to your users
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        <div className="space-y-2">
          <Label htmlFor="title">Announcement Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., New Course Available"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Message Content</Label>
          <Textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Write your announcement message here..."
            rows={4}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="type">Announcement Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="info">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-600" />
                    Information
                  </div>
                </SelectItem>
                <SelectItem value="success">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Success
                  </div>
                </SelectItem>
                <SelectItem value="warning">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    Warning
                  </div>
                </SelectItem>
                <SelectItem value="urgent">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    Urgent
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="priority">Priority Level</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="audience">Target Audience</Label>
          <Select 
            value={formData.targetAudience} 
            onValueChange={(value) => setFormData({ ...formData, targetAudience: value, batchId: '' })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Everyone (Students + Admins)
                </div>
              </SelectItem>
              <SelectItem value="students">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4" />
                  Students Only
                </div>
              </SelectItem>
              <SelectItem value="admins">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Admins Only
                </div>
              </SelectItem>
              <SelectItem value="batch">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Specific Batch
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {formData.targetAudience === 'batch' && (
          <div className="space-y-2">
            <Label htmlFor="batch">Select Batch</Label>
            <Select value={formData.batchId} onValueChange={(value) => setFormData({ ...formData, batchId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a batch" />
              </SelectTrigger>
              <SelectContent>
                {batches.map((batch) => (
                  <SelectItem key={batch.id} value={batch.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{batch.name}</span>
                      <span className="text-xs text-gray-500">
                        ({batch.studentIds.length} students)
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="expires">Expiration Date (optional)</Label>
          <Input
            id="expires"
            type="datetime-local"
            value={formData.expiresAt}
            onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
          />
        </div>

        {/* Preview */}
        <div className="p-4 bg-gray-50 rounded-lg space-y-2">
          <h4 className="font-medium text-sm">Delivery Preview</h4>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Estimated Reach:</span>
            <span className="font-medium text-indigo-600">
              {previewReach.toLocaleString()} users
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Delivery Method:</span>
            <span className="font-medium">Instant Popup + Notification Center</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Show Duration:</span>
            <span className="font-medium">
              {formData.priority === 'high' ? '10' : formData.priority === 'medium' ? '7' : '5'} seconds
            </span>
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button 
          onClick={handleSubmit} 
          className="bg-gradient-to-r from-indigo-600 to-purple-600"
          disabled={!formData.title || !formData.content}
        >
          <Send className="w-4 h-4 mr-2" />
          Send Announcement
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}