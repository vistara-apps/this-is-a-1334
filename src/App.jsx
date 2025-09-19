import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import Analytics from './components/Analytics'
import Settings from './components/Settings'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [user, setUser] = useState({
    email: 'streamer@example.com',
    subscriptionTier: 'free',
    linkedPlatforms: ['twitch']
  })

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <Settings user={user} setUser={setUser} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <AppShell activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </AppShell>
  )
}

export default App