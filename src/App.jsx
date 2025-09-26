import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppHeader from './components/AppHeader'
import Dashboard from './pages/Dashboard'
import IdeaGenerator from './pages/IdeaGenerator'
import ContentRepurposer from './pages/ContentRepurposer'
import CommentPrompts from './pages/CommentPrompts'
import Subscription from './pages/Subscription'

function App() {
  const [user, setUser] = useState({
    email: 'demo@example.com',
    subscriptionTier: 'free',
    generationsLeft: 3
  })

  return (
    <div className="min-h-screen bg-bg">
      <AppHeader user={user} />
      <main className="container py-8">
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/generate-ideas" element={<IdeaGenerator user={user} setUser={setUser} />} />
          <Route path="/repurpose-content" element={<ContentRepurposer user={user} setUser={setUser} />} />
          <Route path="/comment-prompts" element={<CommentPrompts user={user} setUser={setUser} />} />
          <Route path="/subscription" element={<Subscription user={user} setUser={setUser} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App