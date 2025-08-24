import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ExternalLink, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Advertisement } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AdDisplayProps {
  placement: 'dashboard' | 'lesson' | 'roadmap' | 'global';
  className?: string;
}

export function AdDisplay({ placement, className = '' }: AdDisplayProps) {
  const { state, dispatch } = useApp();
  const { advertisements, userRole } = state;

  // Filter ads based on placement and user role
  const relevantAds = advertisements.filter(ad => {
    const now = new Date();
    const startDate = new Date(ad.startDate);
    const endDate = new Date(ad.endDate);
    
    return (
      ad.isActive &&
      (ad.placement === placement || ad.placement === 'global') &&
      startDate <= now &&
      endDate >= now &&
      shouldShowToUser(ad, userRole?.role || '')
    );
  }).sort((a, b) => a.priority - b.priority); // Lower number = higher priority

  const shouldShowToUser = (ad: Advertisement, userRole: string): boolean => {
    switch (ad.targetAudience) {
      case 'all':
        return true;
      case 'students':
        return userRole === 'Student';
      case 'specific-batch':
        // Check if user belongs to the specific batch (simplified for demo)
        return userRole === 'Student';
      default:
        return false;
    }
  };

  const handleAdClick = (ad: Advertisement) => {
    // Track click
    dispatch({ type: 'INCREMENT_AD_CLICKS', payload: ad.id });
    
    // Open link
    if (ad.clickUrl) {
      window.open(ad.clickUrl, '_blank', 'noopener noreferrer');
    }

    // TODO: Implement Supabase analytics tracking
    // await supabaseClient
    //   .from('ad_clicks')
    //   .insert([{ ad_id: ad.id, user_id: currentUser.id, timestamp: new Date() }]);
  };

  const handleAdImpression = (ad: Advertisement) => {
    // Track impression
    dispatch({ type: 'INCREMENT_AD_IMPRESSIONS', payload: ad.id });

    // TODO: Implement Supabase analytics tracking
    // await supabaseClient
    //   .from('ad_impressions')
    //   .insert([{ ad_id: ad.id, user_id: currentUser.id, timestamp: new Date() }]);
  };

  if (relevantAds.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {relevantAds.map((ad) => (
        <AdComponent
          key={ad.id}
          ad={ad}
          onAdClick={handleAdClick}
          onAdImpression={handleAdImpression}
        />
      ))}
    </div>
  );
}

// Individual Ad Component
function AdComponent({ 
  ad, 
  onAdClick, 
  onAdImpression 
}: { 
  ad: Advertisement;
  onAdClick: (ad: Advertisement) => void;
  onAdImpression: (ad: Advertisement) => void;
}) {
  // Track impression when component mounts
  useEffect(() => {
    onAdImpression(ad);
  }, [ad.id]);

  const getAdLayout = () => {
    switch (ad.type) {
      case 'banner':
        return (
          <Card className="glass-card hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onAdClick(ad)}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {ad.imageUrl && (
                  <ImageWithFallback
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="w-20 h-16 object-cover rounded flex-shrink-0"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{ad.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{ad.description}</p>
                      {ad.clickUrl && (
                        <div className="flex items-center gap-1 text-xs text-indigo-600 mt-2">
                          <ExternalLink className="w-3 h-3" />
                          Learn more
                        </div>
                      )}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Sponsored
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      
      case 'sidebar':
        return (
          <Card className="glass-card hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onAdClick(ad)}>
            <CardContent className="p-3">
              {ad.imageUrl && (
                <ImageWithFallback
                  src={ad.imageUrl}
                  alt={ad.title}
                  className="w-full h-24 object-cover rounded mb-3"
                />
              )}
              <div>
                <h4 className="font-medium text-sm mb-1">{ad.title}</h4>
                <p className="text-xs text-gray-600 mb-2 line-clamp-2">{ad.description}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    Sponsored
                  </Badge>
                  {ad.clickUrl && (
                    <ExternalLink className="w-3 h-3 text-indigo-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      
      case 'inline':
        return (
          <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline" className="text-xs">
                Sponsored Content
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              {ad.imageUrl && (
                <ImageWithFallback
                  src={ad.imageUrl}
                  alt={ad.title}
                  className="w-12 h-12 object-cover rounded flex-shrink-0"
                />
              )}
              <div className="flex-1">
                <h4 className="font-medium text-sm">{ad.title}</h4>
                <p className="text-xs text-gray-600 mt-1">{ad.description}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onAdClick(ad)}
                className="flex-shrink-0"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                View
              </Button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {getAdLayout()}
    </motion.div>
  );
}

// Dedicated Ads Section for Student Portal
export function AdsSection() {
  const { state, dispatch } = useApp();
  const { advertisements, userRole } = state;

  const studentAds = advertisements.filter(ad => {
    const now = new Date();
    const startDate = new Date(ad.startDate);
    const endDate = new Date(ad.endDate);
    
    return (
      ad.isActive &&
      startDate <= now &&
      endDate >= now &&
      (ad.targetAudience === 'all' || ad.targetAudience === 'students') &&
      userRole?.role === 'Student'
    );
  }).sort((a, b) => a.priority - b.priority);

  if (studentAds.length === 0) {
    return null;
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Sponsored Content</CardTitle>
            <CardDescription>Discover relevant opportunities</CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">
            {studentAds.length} offers
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {studentAds.slice(0, 3).map((ad) => (
            <AdComponent
              key={ad.id}
              ad={ad}
              onAdClick={(ad) => {
                dispatch({ type: 'INCREMENT_AD_CLICKS', payload: ad.id });
                if (ad.clickUrl) {
                  window.open(ad.clickUrl, '_blank', 'noopener noreferrer');
                }
              }}
              onAdImpression={(ad) => {
                dispatch({ type: 'INCREMENT_AD_IMPRESSIONS', payload: ad.id });
              }}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}