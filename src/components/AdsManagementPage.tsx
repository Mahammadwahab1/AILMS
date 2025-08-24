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
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  Plus, 
  Monitor, 
  Edit, 
  Trash2, 
  Eye, 
  MousePointer, 
  Calendar,
  Target,
  TrendingUp,
  Image as ImageIcon,
  ExternalLink,
  Users,
  BarChart3
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Advertisement } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AdsManagementPage() {
  const { state, dispatch } = useApp();
  const { advertisements, tenants } = state;
  
  const [isCreateAdOpen, setIsCreateAdOpen] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Advertisement | null>(null);
  const [isViewAdOpen, setIsViewAdOpen] = useState(false);

  const handleCreateAd = (formData: any) => {
    const newAd: Advertisement = {
      id: 'ad-' + Date.now(),
      title: formData.title,
      description: formData.description,
      imageUrl: formData.imageUrl,
      clickUrl: formData.clickUrl,
      type: formData.type,
      placement: formData.placement,
      targetAudience: formData.targetAudience,
      tenantId: formData.tenantId,
      batchId: formData.batchId,
      isActive: true,
      startDate: formData.startDate,
      endDate: formData.endDate,
      clickCount: 0,
      impressionCount: 0,
      createdBy: state.user?.id || 'platform-owner',
      createdAt: new Date().toISOString(),
      priority: parseInt(formData.priority) || 1
    };
    
    dispatch({ type: 'ADD_ADVERTISEMENT', payload: newAd });
    setIsCreateAdOpen(false);
  };

  const handleDeleteAd = (adId: string) => {
    if (window.confirm('Are you sure you want to delete this advertisement?')) {
      dispatch({ type: 'DELETE_ADVERTISEMENT', payload: adId });
    }
  };

  const toggleAdStatus = (ad: Advertisement) => {
    dispatch({ 
      type: 'UPDATE_ADVERTISEMENT', 
      payload: { ...ad, isActive: !ad.isActive }
    });
  };

  const getTypeBadgeVariant = (type: string) => {
    switch (type) {
      case 'banner': return 'default';
      case 'popup': return 'secondary';
      case 'sidebar': return 'outline';
      case 'inline': return 'destructive';
      default: return 'outline';
    }
  };

  const getCTR = (ad: Advertisement) => {
    return ad.impressionCount > 0 ? ((ad.clickCount / ad.impressionCount) * 100) : 0;
  };

  const getTotalImpressions = () => advertisements.reduce((sum, ad) => sum + ad.impressionCount, 0);
  const getTotalClicks = () => advertisements.reduce((sum, ad) => sum + ad.clickCount, 0);
  const getAverageCTR = () => {
    const totalImpressions = getTotalImpressions();
    const totalClicks = getTotalClicks();
    return totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100) : 0;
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
            <h1 className="text-3xl gradient-text font-bold">Ads Management</h1>
            <p className="text-gray-600 mt-1">Create and manage advertisements across the platform</p>
          </div>
          
          <Dialog open={isCreateAdOpen} onOpenChange={setIsCreateAdOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600">
                <Plus className="w-4 h-4 mr-2" />
                Create Advertisement
              </Button>
            </DialogTrigger>
            <CreateAdDialog onSubmit={handleCreateAd} />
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
              <CardTitle className="text-sm font-medium">Total Ads</CardTitle>
              <Monitor className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{advertisements.length}</div>
              <p className="text-xs text-muted-foreground">
                {advertisements.filter(ad => ad.isActive).length} active
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Impressions</CardTitle>
              <Eye className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {getTotalImpressions().toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Views across all ads
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
              <MousePointer className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {getTotalClicks().toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Clicks generated
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average CTR</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {getAverageCTR().toFixed(2)}%
              </div>
              <p className="text-xs text-muted-foreground">
                Click-through rate
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Ads Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>All Advertisements</CardTitle>
              <CardDescription>
                Manage all platform advertisements and their performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Advertisement</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Placement</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead>Period</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {advertisements.map((ad) => {
                      const ctr = getCTR(ad);
                      const isExpired = new Date(ad.endDate) < new Date();
                      
                      return (
                        <TableRow key={ad.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              {ad.imageUrl ? (
                                <ImageWithFallback
                                  src={ad.imageUrl}
                                  alt={ad.title}
                                  className="w-12 h-8 object-cover rounded"
                                />
                              ) : (
                                <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center">
                                  <ImageIcon className="w-4 h-4 text-gray-400" />
                                </div>
                              )}
                              <div className="max-w-xs">
                                <div className="font-medium truncate">{ad.title}</div>
                                <div className="text-sm text-gray-500 line-clamp-2">
                                  {ad.description}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <Badge variant={getTypeBadgeVariant(ad.type)} className="capitalize">
                              {ad.type}
                            </Badge>
                          </TableCell>
                          
                          <TableCell>
                            <div className="text-sm">
                              <div className="font-medium capitalize">{ad.placement}</div>
                              <div className="text-gray-500 text-xs">Priority: {ad.priority}</div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <Eye className="w-3 h-3" />
                                <span>{ad.impressionCount.toLocaleString()}</span>
                                <MousePointer className="w-3 h-3 ml-2" />
                                <span>{ad.clickCount}</span>
                              </div>
                              <div className="text-xs text-gray-600">
                                CTR: {ctr.toFixed(2)}%
                              </div>
                              <Progress value={Math.min(ctr * 10, 100)} className="w-16 h-1" />
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <div className="text-sm">
                              <div className="text-gray-600">
                                {new Date(ad.startDate).toLocaleDateString()}
                              </div>
                              <div className="text-gray-600">
                                to {new Date(ad.endDate).toLocaleDateString()}
                              </div>
                              {isExpired && (
                                <Badge variant="outline" className="text-xs mt-1">
                                  Expired
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            <Badge variant={ad.isActive && !isExpired ? 'default' : 'secondary'}>
                              {ad.isActive && !isExpired ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedAd(ad);
                                  setIsViewAdOpen(true);
                                }}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleAdStatus(ad)}
                              >
                                {ad.isActive ? 'Pause' : 'Activate'}
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteAd(ad.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {advertisements.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Monitor className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No advertisements yet</p>
                  <p className="text-sm">Create your first ad to start monetizing your platform</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* View Ad Dialog */}
        <Dialog open={isViewAdOpen} onOpenChange={setIsViewAdOpen}>
          {selectedAd && <ViewAdDialog ad={selectedAd} />}
        </Dialog>
      </div>
    </div>
  );
}

// Create Advertisement Dialog Component
function CreateAdDialog({ onSubmit }: { onSubmit: (data: any) => void }) {
  const { state } = useApp();
  const { batches } = state;
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    clickUrl: '',
    type: 'banner',
    placement: 'dashboard',
    targetAudience: 'students',
    batchId: '',
    startDate: '',
    endDate: '',
    priority: '1'
  });

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      title: '',
      description: '',
      imageUrl: '',
      clickUrl: '',
      type: 'banner',
      placement: 'dashboard',
      targetAudience: 'students',
      batchId: '',
      startDate: '',
      endDate: '',
      priority: '1'
    });
  };

  return (
    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Monitor className="w-5 h-5" />
          Create New Advertisement
        </DialogTitle>
        <DialogDescription>
          Create an advertisement that will be displayed to students across the platform
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-gray-700">Basic Information</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="adTitle">Advertisement Title</Label>
              <Input
                id="adTitle"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Special Course Discount"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="clickUrl">Click URL</Label>
              <Input
                id="clickUrl"
                type="url"
                value={formData.clickUrl}
                onChange={(e) => setFormData({ ...formData, clickUrl: e.target.value })}
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your advertisement..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL (optional)</Label>
            <Input
              id="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://images.example.com/ad-image.jpg"
            />
            {formData.imageUrl && (
              <div className="mt-2">
                <ImageWithFallback
                  src={formData.imageUrl}
                  alt="Ad preview"
                  className="w-32 h-20 object-cover rounded border"
                />
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Display Settings */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-gray-700">Display Settings</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="adType">Advertisement Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="banner">Banner Ad</SelectItem>
                  <SelectItem value="sidebar">Sidebar Ad</SelectItem>
                  <SelectItem value="inline">Inline Ad</SelectItem>
                  <SelectItem value="popup">Popup Ad</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="placement">Placement Location</Label>
              <Select value={formData.placement} onValueChange={(value) => setFormData({ ...formData, placement: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dashboard">Dashboard</SelectItem>
                  <SelectItem value="lesson">Lesson Pages</SelectItem>
                  <SelectItem value="roadmap">Roadmap</SelectItem>
                  <SelectItem value="global">All Pages</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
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
                  <SelectItem value="all">Everyone</SelectItem>
                  <SelectItem value="students">Students Only</SelectItem>
                  <SelectItem value="specific-batch">Specific Batch</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">High Priority</SelectItem>
                  <SelectItem value="2">Medium Priority</SelectItem>
                  <SelectItem value="3">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {formData.targetAudience === 'specific-batch' && (
            <div className="space-y-2">
              <Label htmlFor="batchSelect">Select Batch</Label>
              <Select value={formData.batchId} onValueChange={(value) => setFormData({ ...formData, batchId: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a batch" />
                </SelectTrigger>
                <SelectContent>
                  {batches.map((batch) => (
                    <SelectItem key={batch.id} value={batch.id}>
                      {batch.name} ({batch.studentIds.length} students)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <Separator />

        {/* Schedule */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-gray-700">Schedule</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="datetime-local"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="datetime-local"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        {formData.title && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-gray-700">Preview</h4>
            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  {formData.imageUrl && (
                    <ImageWithFallback
                      src={formData.imageUrl}
                      alt="Ad preview"
                      className="w-16 h-12 object-cover rounded"
                    />
                  )}
                  <div>
                    <h5 className="font-medium">{formData.title}</h5>
                    <p className="text-sm text-gray-600">{formData.description}</p>
                    {formData.clickUrl && (
                      <div className="flex items-center gap-1 text-xs text-indigo-600 mt-1">
                        <ExternalLink className="w-3 h-3" />
                        {formData.clickUrl}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button 
          onClick={handleSubmit} 
          className="bg-gradient-to-r from-indigo-600 to-purple-600"
          disabled={!formData.title || !formData.description || !formData.startDate || !formData.endDate}
        >
          Create Advertisement
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// View Advertisement Dialog Component
function ViewAdDialog({ ad }: { ad: Advertisement }) {
  const ctr = ad.impressionCount > 0 ? ((ad.clickCount / ad.impressionCount) * 100) : 0;
  const isExpired = new Date(ad.endDate) < new Date();
  const daysRunning = Math.floor((new Date().getTime() - new Date(ad.startDate).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Monitor className="w-5 h-5" />
          {ad.title}
        </DialogTitle>
        <DialogDescription>Advertisement details and performance metrics</DialogDescription>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Ad Content */}
        <div className="space-y-3">
          {ad.imageUrl && (
            <ImageWithFallback
              src={ad.imageUrl}
              alt={ad.title}
              className="w-full h-48 object-cover rounded-lg"
            />
          )}
          <div>
            <h4 className="font-medium">{ad.title}</h4>
            <p className="text-gray-600 mt-1">{ad.description}</p>
            {ad.clickUrl && (
              <div className="flex items-center gap-1 text-sm text-indigo-600 mt-2">
                <ExternalLink className="w-3 h-3" />
                <a href={ad.clickUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {ad.clickUrl}
                </a>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Performance Metrics */}
        <div className="space-y-3">
          <h4 className="font-medium">Performance Metrics</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <Eye className="w-4 h-4" />
                <span className="text-sm font-medium">Impressions</span>
              </div>
              <div className="text-2xl font-bold text-blue-700">
                {ad.impressionCount.toLocaleString()}
              </div>
            </div>
            
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 text-green-600 mb-1">
                <MousePointer className="w-4 h-4" />
                <span className="text-sm font-medium">Clicks</span>
              </div>
              <div className="text-2xl font-bold text-green-700">
                {ad.clickCount.toLocaleString()}
              </div>
            </div>
            
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 text-purple-600 mb-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">CTR</span>
              </div>
              <div className="text-2xl font-bold text-purple-700">
                {ctr.toFixed(2)}%
              </div>
            </div>
            
            <div className="p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2 text-orange-600 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-medium">Days Running</span>
              </div>
              <div className="text-2xl font-bold text-orange-700">
                {daysRunning}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Configuration Details */}
        <div className="space-y-3">
          <h4 className="font-medium">Configuration</h4>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Type:</span>
              <span className="ml-2 font-medium capitalize">{ad.type}</span>
            </div>
            <div>
              <span className="text-gray-500">Placement:</span>
              <span className="ml-2 font-medium capitalize">{ad.placement}</span>
            </div>
            <div>
              <span className="text-gray-500">Target:</span>
              <span className="ml-2 font-medium capitalize">{ad.targetAudience}</span>
            </div>
            <div>
              <span className="text-gray-500">Priority:</span>
              <span className="ml-2 font-medium">{ad.priority}</span>
            </div>
            <div>
              <span className="text-gray-500">Status:</span>
              <span className="ml-2">
                <Badge variant={ad.isActive && !isExpired ? 'default' : 'secondary'}>
                  {ad.isActive && !isExpired ? 'Active' : 'Inactive'}
                </Badge>
              </span>
            </div>
            <div>
              <span className="text-gray-500">Created:</span>
              <span className="ml-2 font-medium">
                {new Date(ad.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600">
              <strong>Campaign Period:</strong> {new Date(ad.startDate).toLocaleDateString()} - {new Date(ad.endDate).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}