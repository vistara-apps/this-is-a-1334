import React, { useState } from 'react'
import ShareButton from './ShareButton'
import { Play, Eye, Calendar, TrendingUp, ExternalLink } from 'lucide-react'

const ClipCard = ({ clip, variant = 'viewable' }) => {
  const [isSharing, setIsSharing] = useState(false)
  const [sharedPlatforms, setSharedPlatforms] = useState(clip.sharedToPlatforms || [])

  const handleShare = async (platform) => {
    setIsSharing(true)
    
    // Simulate sharing API call
    setTimeout(() => {
      if (!sharedPlatforms.includes(platform)) {
        setSharedPlatforms([...sharedPlatforms, platform])
      }
      setIsSharing(false)
    }, 1000)
  }

  const handlePreview = () => {
    // In a real app, this would open a video modal
    window.open(clip.url, '_blank')
  }

  const getEngagementColor = (score) => {
    if (score >= 90) return 'text-accent'
    if (score >= 75) return 'text-yellow-400'
    return 'text-gray-400'
  }

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'twitch':
        return '🟣'
      case 'youtube':
        return '🔴'
      default:
        return '📺'
    }
  }

  return (
    <div className="clip-card group animate-fade-in">
      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={clip.thumbnailUrl}
          alt={clip.title}
          className="w-full h-48 object-cover transition-transform duration-250 group-hover:scale-105"
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center">
          <button
            onClick={handlePreview}
            className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-opacity-30 transition-all duration-150"
          >
            <Play className="w-8 h-8 text-white ml-1" />
          </button>
        </div>

        {/* Platform Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-black bg-opacity-60 rounded-md px-2 py-1 backdrop-blur-sm">
          <span className="text-sm">{getPlatformIcon(clip.platform)}</span>
          <span className="text-xs font-medium capitalize">{clip.platform}</span>
        </div>

        {/* Engagement Score */}
        <div className="absolute top-3 right-3 bg-black bg-opacity-60 rounded-md px-2 py-1 backdrop-blur-sm">
          <div className={`flex items-center gap-1 ${getEngagementColor(clip.detectedEngagementScore)}`}>
            <TrendingUp className="w-3 h-3" />
            <span className="text-xs font-medium">{clip.detectedEngagementScore}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg mb-1 group-hover:text-accent transition-colors duration-150">
            {clip.title}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{clip.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date(clip.creationDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        {variant === 'shareable' && (
          <div className="space-y-3">
            {/* Shared Platforms */}
            {sharedPlatforms.length > 0 && (
              <div className="flex flex-wrap gap-1">
                <span className="text-xs text-gray-500">Shared to:</span>
                {sharedPlatforms.map((platform) => (
                  <span
                    key={platform}
                    className="text-xs bg-accent text-black px-2 py-1 rounded-sm font-medium"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            )}

            {/* Share Buttons */}
            <div className="flex flex-wrap gap-2">
              <ShareButton
                variant="twitter"
                onClick={() => handleShare('twitter')}
                disabled={isSharing}
                isShared={sharedPlatforms.includes('twitter')}
              />
              <ShareButton
                variant="tiktok"
                onClick={() => handleShare('tiktok')}
                disabled={isSharing}
                isShared={sharedPlatforms.includes('tiktok')}
              />
              <ShareButton
                variant="youtube-shorts"
                onClick={() => handleShare('youtube-shorts')}
                disabled={isSharing}
                isShared={sharedPlatforms.includes('youtube-shorts')}
              />
            </div>
          </div>
        )}

        {variant === 'viewable' && (
          <button
            onClick={handlePreview}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            View Clip
          </button>
        )}
      </div>
    </div>
  )
}

export default ClipCard