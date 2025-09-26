import React, { useState } from 'react'
import { Lightbulb, Wand2 } from 'lucide-react'
import InputTextarea from '../components/InputTextarea'
import Button from '../components/Button'
import TextAreaWithHeader from '../components/TextAreaWithHeader'
import { generateIdeas } from '../utils/aiService'

function IdeaGenerator({ user, setUser }) {
  const [keywords, setKeywords] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [contentType, setContentType] = useState('blog')
  const [generatedIdeas, setGeneratedIdeas] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!keywords.trim()) {
      setError('Please enter some keywords or topics')
      return
    }

    if (user.subscriptionTier === 'free' && user.generationsLeft <= 0) {
      setError('You have reached your generation limit. Please upgrade to continue.')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const ideas = await generateIdeas({
        keywords: keywords.trim(),
        targetAudience: targetAudience.trim(),
        contentType
      })
      
      setGeneratedIdeas(ideas)
      
      // Update user generations left
      if (user.subscriptionTier === 'free') {
        setUser(prev => ({
          ...prev,
          generationsLeft: prev.generationsLeft - 1
        }))
      }
    } catch (err) {
      setError('Failed to generate ideas. Please try again.')
      console.error('Generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedIdeas)
  }

  const handleDownload = () => {
    const blob = new Blob([generatedIdeas], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'content-ideas.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Lightbulb className="h-12 w-12 text-accent mr-3" />
          <h1 className="text-3xl font-semibold text-text-primary">AI-Powered Idea Generator</h1>
        </div>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Transform your niche keywords into engaging content ideas. Generate blog titles, social media posts, and video concepts in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Generate Content Ideas</h2>
            
            <div className="space-y-4">
              <InputTextarea
                label="Keywords/Topics *"
                placeholder="e.g., sustainable fashion, productivity tips, small business marketing..."
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                rows={3}
                error={error && !keywords.trim() ? 'Keywords are required' : ''}
              />

              <InputTextarea
                label="Target Audience (Optional)"
                placeholder="e.g., millennials interested in eco-friendly lifestyle, entrepreneurs, busy professionals..."
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                rows={2}
              />

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Content Type
                </label>
                <select
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-primary focus:border-primary bg-surface text-text-primary"
                >
                  <option value="blog">Blog Posts</option>
                  <option value="social">Social Media</option>
                  <option value="video">Video Scripts</option>
                  <option value="mixed">Mixed Content</option>
                </select>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button
                onClick={handleGenerate}
                loading={isLoading}
                disabled={user.subscriptionTier === 'free' && user.generationsLeft <= 0}
                className="w-full"
                size="lg"
              >
                <Wand2 className="h-5 w-5 mr-2" />
                Generate Ideas
              </Button>

              {user.subscriptionTier === 'free' && (
                <p className="text-xs text-text-secondary text-center">
                  {user.generationsLeft} generations remaining
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {generatedIdeas ? (
            <TextAreaWithHeader
              title="Generated Content Ideas"
              content={generatedIdeas}
              onCopy={handleCopy}
              onDownload={handleDownload}
            />
          ) : (
            <div className="card p-8 text-center">
              <Lightbulb className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-secondary mb-2">No ideas generated yet</h3>
              <p className="text-text-secondary">
                Enter your keywords and click "Generate Ideas" to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default IdeaGenerator