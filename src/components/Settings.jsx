import React, { useState } from 'react'
import { Check, X, Link, Unlink, Crown, Zap } from 'lucide-react'

const Settings = ({ user, setUser }) => {
  const [isLinking, setIsLinking] = useState(false)
  const [linkingPlatform, setLinkingPlatform] = useState(null)

  const platforms = [
    {
      id: 'twitch',
      name: 'Twitch',
      icon: '🟣',
      connected: user.linkedPlatforms.includes('twitch'),
      description: 'Connect your Twitch account to analyze clips from your streams'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: '🔴',
      connected: user.linkedPlatforms.includes('youtube'),
      description: 'Connect your YouTube channel to discover engaging moments'
    }
  ]

  const handlePlatformToggle = async (platformId, isConnected) => {
    setIsLinking(true)
    setLinkingPlatform(platformId)

    // Simulate OAuth flow
    setTimeout(() => {
      if (isConnected) {
        // Disconnect
        setUser({
          ...user,
          linkedPlatforms: user.linkedPlatforms.filter(p => p !== platformId)
        })
      } else {
        // Connect
        setUser({
          ...user,
          linkedPlatforms: [...user.linkedPlatforms, platformId]
        })
      }
      setIsLinking(false)
      setLinkingPlatform(null)
    }, 2000)
  }

  const handleUpgrade = () => {
    setUser({
      ...user,
      subscriptionTier: 'pro'
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-5xl font-bold mb-2">Settings</h2>
        <p className="text-gray-400 text-base leading-7">
          Manage your account, connected platforms, and subscription
        </p>
      </div>

      {/* Account Info */}
      <div className="clip-card p-6">
        <h3 className="text-2xl font-semibold mb-4">Account Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={user.email}
              className="w-full bg-bg border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              readOnly
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {user.subscriptionTier === 'pro' ? (
                <Crown className="w-5 h-5 text-accent" />
              ) : (
                <Zap className="w-5 h-5 text-gray-400" />
              )}
              <span className="capitalize font-medium">
                {user.subscriptionTier} Plan
              </span>
            </div>
            
            {user.subscriptionTier === 'free' && (
              <button
                onClick={handleUpgrade}
                className="btn-accent text-sm"
              >
                Upgrade to Pro
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Connected Platforms */}
      <div className="clip-card p-6">
        <h3 className="text-2xl font-semibold mb-4">Connected Platforms</h3>
        <div className="space-y-4">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className="flex items-center justify-between p-4 bg-bg rounded-md border border-gray-700"
            >
              <div className="flex items-center gap-4">
                <div className="text-2xl">{platform.icon}</div>
                <div>
                  <div className="font-medium flex items-center gap-2">
                    {platform.name}
                    {platform.connected && (
                      <Check className="w-4 h-4 text-accent" />
                    )}
                  </div>
                  <div className="text-sm text-gray-400">
                    {platform.description}
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => handlePlatformToggle(platform.id, platform.connected)}
                disabled={isLinking && linkingPlatform === platform.id}
                className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-150 ${
                  platform.connected
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'btn-accent'
                }`}
              >
                {isLinking && linkingPlatform === platform.id ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : platform.connected ? (
                  <>
                    <Unlink className="w-4 h-4" />
                    <span>Disconnect</span>
                  </>
                ) : (
                  <>
                    <Link className="w-4 h-4" />
                    <span>Connect</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Details */}
      <div className="clip-card p-6">
        <h3 className="text-2xl font-semibold mb-4">Subscription</h3>
        
        {user.subscriptionTier === 'free' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-bg rounded-md border border-gray-700">
              <div>
                <div className="font-medium">Free Plan</div>
                <div className="text-sm text-gray-400">
                  • 5 clips per day<br />
                  • Basic analytics<br />
                  • Standard support
                </div>
              </div>
              <div className="text-2xl font-bold">$0</div>
            </div>
            
            <div className="border border-accent rounded-md overflow-hidden">
              <div className="flex items-center justify-between p-4 bg-accent bg-opacity-10">
                <div>
                  <div className="font-medium flex items-center gap-2">
                    <Crown className="w-5 h-5 text-accent" />
                    Pro Plan
                  </div>
                  <div className="text-sm text-gray-400">
                    • Unlimited clips<br />
                    • Advanced analytics<br />
                    • Priority support<br />
                    • Custom branding
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">$5</div>
                  <div className="text-sm text-gray-400">/month</div>
                </div>
              </div>
              <div className="p-4 bg-accent bg-opacity-5">
                <button
                  onClick={handleUpgrade}
                  className="w-full btn-accent"
                >
                  Upgrade Now
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-accent bg-opacity-10 rounded-md border border-accent">
              <div>
                <div className="font-medium flex items-center gap-2">
                  <Crown className="w-5 h-5 text-accent" />
                  Pro Plan Active
                </div>
                <div className="text-sm text-gray-400">
                  Next billing date: February 15, 2024
                </div>
              </div>
              <div className="text-2xl font-bold text-accent">$5/mo</div>
            </div>
            
            <div className="flex gap-4">
              <button className="btn-primary flex-1">
                Manage Billing
              </button>
              <button className="px-4 py-2 border border-gray-600 rounded-md text-gray-400 hover:text-white hover:border-gray-500 transition-colors duration-150">
                Cancel Subscription
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Settings