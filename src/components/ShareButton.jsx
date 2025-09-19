import React from 'react'
import { Twitter, Music, Youtube, Check, Loader2 } from 'lucide-react'

const ShareButton = ({ variant, onClick, disabled, isShared }) => {
  const getButtonConfig = (variant) => {
    switch (variant) {
      case 'twitter':
        return {
          icon: Twitter,
          label: 'Twitter',
          className: 'bg-blue-500 hover:bg-blue-600 text-white'
        }
      case 'tiktok':
        return {
          icon: Music,
          label: 'TikTok',
          className: 'bg-black hover:bg-gray-800 text-white'
        }
      case 'youtube-shorts':
        return {
          icon: Youtube,
          label: 'YouTube',
          className: 'bg-red-500 hover:bg-red-600 text-white'
        }
      default:
        return {
          icon: Twitter,
          label: 'Share',
          className: 'bg-gray-500 hover:bg-gray-600 text-white'
        }
    }
  }

  const config = getButtonConfig(variant)
  const Icon = config.icon

  return (
    <button
      onClick={onClick}
      disabled={disabled || isShared}
      className={`
        flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium
        transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed
        ${isShared 
          ? 'bg-accent text-black' 
          : disabled 
            ? 'bg-gray-600 text-gray-300'
            : config.className
        }
      `}
    >
      {disabled && !isShared ? (
        <Loader2 className="w-3 h-3 animate-spin" />
      ) : isShared ? (
        <Check className="w-3 h-3" />
      ) : (
        <Icon className="w-3 h-3" />
      )}
      <span>
        {isShared ? 'Shared' : config.label}
      </span>
    </button>
  )
}

export default ShareButton