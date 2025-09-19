import React from 'react'
import { ChevronDown } from 'lucide-react'

const PlatformSelector = ({ selected, onSelect }) => {
  const platforms = [
    { id: 'all', label: 'All Platforms', icon: '📺' },
    { id: 'twitch', label: 'Twitch', icon: '🟣' },
    { id: 'youtube', label: 'YouTube', icon: '🔴' },
  ]

  const selectedPlatform = platforms.find(p => p.id === selected)

  return (
    <div className="relative">
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className="appearance-none bg-surface border border-gray-600 rounded-md px-4 py-2 pr-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      >
        {platforms.map((platform) => (
          <option key={platform.id} value={platform.id}>
            {platform.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  )
}

export default PlatformSelector