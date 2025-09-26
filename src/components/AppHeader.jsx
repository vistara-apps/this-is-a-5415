import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles, User, CreditCard } from 'lucide-react'

function AppHeader({ user }) {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard' },
    { path: '/generate-ideas', label: 'Generate Ideas' },
    { path: '/repurpose-content', label: 'Repurpose Content' },
    { path: '/comment-prompts', label: 'Comment Prompts' },
  ]

  return (
    <header className="bg-surface shadow-card border-b border-gray-200">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-text-primary">NicheSpark AI</span>
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-text-secondary">Generations left:</span>
              <span className="font-semibold text-accent">{user.generationsLeft}</span>
            </div>
            <Link to="/subscription" className="btn-secondary text-xs">
              <CreditCard className="h-4 w-4 mr-1" />
              {user.subscriptionTier === 'free' ? 'Upgrade' : 'Pro'}
            </Link>
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-text-secondary" />
              <span className="text-sm text-text-secondary">{user.email}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AppHeader