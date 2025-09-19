import React, { useState } from 'react'
import AnalyticsChart from './AnalyticsChart'
import { TrendingUp, Eye, Share2, Calendar } from 'lucide-react'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')

  const mockAnalyticsData = {
    views: [
      { date: '2024-01-10', value: 1200 },
      { date: '2024-01-11', value: 1800 },
      { date: '2024-01-12', value: 2200 },
      { date: '2024-01-13', value: 1600 },
      { date: '2024-01-14', value: 2800 },
      { date: '2024-01-15', value: 3200 },
      { date: '2024-01-16', value: 2400 },
    ],
    engagement: [
      { date: '2024-01-10', value: 75 },
      { date: '2024-01-11', value: 82 },
      { date: '2024-01-12', value: 88 },
      { date: '2024-01-13', value: 79 },
      { date: '2024-01-14', value: 91 },
      { date: '2024-01-15', value: 95 },
      { date: '2024-01-16', value: 87 },
    ]
  }

  const stats = [
    {
      label: 'Total Views',
      value: '15.2K',
      change: '+12.5%',
      trend: 'up',
      icon: Eye
    },
    {
      label: 'Avg. Engagement',
      value: '86',
      change: '+5.2%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      label: 'Shares',
      value: '284',
      change: '+23.1%',
      trend: 'up',
      icon: Share2
    },
    {
      label: 'Clips Created',
      value: '12',
      change: '+2',
      trend: 'up',
      icon: Calendar
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-5xl font-bold mb-2">Analytics</h2>
          <p className="text-gray-400 text-base leading-7">
            Track your clip performance and engagement metrics
          </p>
        </div>
        
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-surface border border-gray-600 rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="clip-card p-6">
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-8 h-8 text-accent" />
                <span className={`text-sm font-medium ${
                  stat.trend === 'up' ? 'text-accent' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="clip-card p-6">
          <h3 className="text-xl font-semibold mb-4">Views Over Time</h3>
          <AnalyticsChart 
            data={mockAnalyticsData.views} 
            variant="views" 
            timeRange={timeRange}
          />
        </div>
        
        <div className="clip-card p-6">
          <h3 className="text-xl font-semibold mb-4">Engagement Score</h3>
          <AnalyticsChart 
            data={mockAnalyticsData.engagement} 
            variant="engagement" 
            timeRange={timeRange}
          />
        </div>
      </div>

      {/* Top Performing Clips */}
      <div className="clip-card p-6">
        <h3 className="text-xl font-semibold mb-4">Top Performing Clips</h3>
        <div className="space-y-4">
          {[
            { title: 'Perfect Speedrun', views: 22100, engagement: 97 },
            { title: 'Insane Clutch Play', views: 15420, engagement: 95 },
            { title: 'Viewer Roast Session', views: 12350, engagement: 92 },
            { title: 'Epic Fail Compilation', views: 8930, engagement: 88 },
            { title: 'Chat Goes Wild', views: 7820, engagement: 85 },
          ].map((clip, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-bg rounded-md">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-accent text-black rounded-md flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium">{clip.title}</div>
                  <div className="text-sm text-gray-400">{clip.views.toLocaleString()} views</div>
                </div>
              </div>
              <div className="text-accent font-semibold">
                {clip.engagement}% engagement
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics