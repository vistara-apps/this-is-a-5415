import React from 'react'
import { Lightbulb, RefreshCw, MessageSquare, TrendingUp } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'

function Dashboard({ user }) {
  const features = [
    {
      icon: Lightbulb,
      title: 'AI-Powered Idea Generator',
      description: 'Generate fresh content ideas for your niche. Get blog titles, social media posts, and video concepts tailored to your audience.',
      link: '/generate-ideas',
    },
    {
      icon: RefreshCw,
      title: 'Content Repurposing Assistant',
      description: 'Transform your long-form content into bite-sized social media posts, tweet threads, and video scripts.',
      link: '/repurpose-content',
    },
    {
      icon: MessageSquare,
      title: 'Comment Prompt Generator',
      description: 'Create engaging questions and prompts to boost audience interaction and community building.',
      link: '/comment-prompts',
    },
  ]

  const stats = [
    { label: 'Ideas Generated', value: '47', icon: Lightbulb },
    { label: 'Content Repurposed', value: '23', icon: RefreshCw },
    { label: 'Prompts Created', value: '18', icon: MessageSquare },
    { label: 'Engagement Boost', value: '+34%', icon: TrendingUp },
  ]

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight text-text-primary mb-4">
          Welcome to NicheSpark AI
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Ignite your content with AI-powered ideas and repurposing. Transform your creative process and reach more audiences across platforms.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-6 text-center">
            <stat.icon className="h-8 w-8 text-accent mx-auto mb-3" />
            <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
            <div className="text-sm text-text-secondary">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="space-y-6">
        <h2 className="text-3xl font-semibold text-text-primary text-center">
          Powerful Features for Content Creators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              highlighted={index === 0}
              disabled={user.subscriptionTier === 'free' && user.generationsLeft <= 0}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      {user.subscriptionTier === 'free' && (
        <div className="card p-8 text-center bg-gradient-to-r from-primary to-accent text-white">
          <h3 className="text-2xl font-semibold mb-4">Ready to unlock unlimited creativity?</h3>
          <p className="text-lg mb-6 opacity-90">
            Upgrade to Pro for unlimited generations and advanced features.
          </p>
          <a
            href="/subscription"
            className="inline-flex items-center bg-white text-primary px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors duration-200"
          >
            Upgrade to Pro
          </a>
        </div>
      )}
    </div>
  )
}

export default Dashboard