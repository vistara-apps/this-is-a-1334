import React, { useState, useEffect } from 'react'
import ClipCard from './ClipCard'
import PlatformSelector from './PlatformSelector'
import { RefreshCw, Plus } from 'lucide-react'

const Dashboard = ({ user }) => {
  const [clips, setClips] = useState([])
  const [selectedPlatform, setSelectedPlatform] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Mock clips data
  const mockClips = [
    {
      clipId: '1',
      platform: 'twitch',
      url: 'https://clips.twitch.tv/example1',
      thumbnailUrl: 'https://picsum.photos/400/225?random=1',
      title: 'Insane Clutch Play',
      detectedEngagementScore: 95,
      creationDate: '2024-01-15',
      views: 15420,
      sharedToPlatforms: ['twitter']
    },
    {
      clipId: '2',
      platform: 'youtube',
      url: 'https://youtube.com/clip/example2',
      thumbnailUrl: 'https://picsum.photos/400/225?random=2',
      title: 'Epic Fail Compilation',
      detectedEngagementScore: 88,
      creationDate: '2024-01-14',
      views: 8930,
      sharedToPlatforms: []
    },
    {
      clipId: '3',
      platform: 'twitch',
      url: 'https://clips.twitch.tv/example3',
      thumbnailUrl: 'https://picsum.photos/400/225?random=3',
      title: 'Viewer Roast Session',
      detectedEngagementScore: 92,
      creationDate: '2024-01-13',
      views: 12350,
      sharedToPlatforms: ['twitter', 'tiktok']
    },
    {
      clipId: '4',
      platform: 'youtube',
      url: 'https://youtube.com/clip/example4',
      thumbnailUrl: 'https://picsum.photos/400/225?random=4',
      title: 'Perfect Speedrun',
      detectedEngagementScore: 97,
      creationDate: '2024-01-12',
      views: 22100,
      sharedToPlatforms: ['youtube-shorts']
    },
    {
      clipId: '5',
      platform: 'twitch',
      url: 'https://clips.twitch.tv/example5',
      thumbnailUrl: 'https://picsum.photos/400/225?random=5',
      title: 'Chat Goes Wild',
      detectedEngagementScore: 85,
      creationDate: '2024-01-11',
      views: 7820,
      sharedToPlatforms: []
    }
  ]

  useEffect(() => {
    setClips(mockClips)
  }, [])

  const handleRefresh = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setClips([...mockClips])
      setIsLoading(false)
    }, 1500)
  }

  const filteredClips = selectedPlatform === 'all' 
    ? clips 
    : clips.filter(clip => clip.platform === selectedPlatform)

  const topClips = filteredClips
    .sort((a, b) => b.detectedEngagementScore - a.detectedEngagementScore)
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-5xl font-bold mb-2">Your Top Clips</h2>
          <p className="text-gray-400 text-base leading-7">
            Automatically identified engaging moments from your streams
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <PlatformSelector 
            selected={selectedPlatform} 
            onSelect={setSelectedPlatform} 
          />
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="btn-primary flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="clip-card p-6">
          <div className="text-accent text-2xl font-bold">{clips.length}</div>
          <div className="text-gray-400 text-sm">Total Clips</div>
        </div>
        <div className="clip-card p-6">
          <div className="text-accent text-2xl font-bold">
            {clips.reduce((sum, clip) => sum + clip.views, 0).toLocaleString()}
          </div>
          <div className="text-gray-400 text-sm">Total Views</div>
        </div>
        <div className="clip-card p-6">
          <div className="text-accent text-2xl font-bold">
            {clips.filter(clip => clip.sharedToPlatforms.length > 0).length}
          </div>
          <div className="text-gray-400 text-sm">Shared Clips</div>
        </div>
        <div className="clip-card p-6">
          <div className="text-accent text-2xl font-bold">
            {Math.round(clips.reduce((sum, clip) => sum + clip.detectedEngagementScore, 0) / clips.length)}
          </div>
          <div className="text-gray-400 text-sm">Avg. Engagement</div>
        </div>
      </div>

      {/* Clips Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">
            Top 5 Clips {selectedPlatform !== 'all' && `(${selectedPlatform})`}
          </h3>
          {user.subscriptionTier === 'free' && (
            <div className="text-sm text-gray-400">
              Free tier: 5 clips • <span className="text-accent">Upgrade for unlimited</span>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="clip-card p-4 animate-pulse">
                <div className="bg-surface rounded-md h-48 mb-4"></div>
                <div className="bg-surface rounded h-4 mb-2"></div>
                <div className="bg-surface rounded h-3 w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topClips.map((clip) => (
              <ClipCard 
                key={clip.clipId} 
                clip={clip} 
                variant="shareable"
              />
            ))}
          </div>
        )}

        {topClips.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h4 className="text-xl font-semibold mb-2">No clips found</h4>
            <p className="text-gray-400 mb-4">
              Link your streaming platforms to start discovering your best moments
            </p>
            <button className="btn-accent">Connect Platform</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard