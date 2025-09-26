import React, { useState } from 'react'
import { RefreshCw, Upload } from 'lucide-react'
import InputTextarea from '../components/InputTextarea'
import Button from '../components/Button'
import TextAreaWithHeader from '../components/TextAreaWithHeader'
import { repurposeContent } from '../utils/aiService'

function ContentRepurposer({ user, setUser }) {
  const [originalContent, setOriginalContent] = useState('')
  const [targetPlatforms, setTargetPlatforms] = useState(['twitter'])
  const [repurposedContent, setRepurposedContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const platforms = [
    { id: 'twitter', label: 'Twitter/X' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'tiktok', label: 'TikTok' },
    { id: 'youtube', label: 'YouTube Shorts' },
  ]

  const handlePlatformChange = (platformId) => {
    setTargetPlatforms(prev => 
      prev.includes(platformId)
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    )
  }

  const handleRepurpose = async () => {
    if (!originalContent.trim()) {
      setError('Please enter some content to repurpose')
      return
    }

    if (targetPlatforms.length === 0) {
      setError('Please select at least one target platform')
      return
    }

    if (user.subscriptionTier === 'free' && user.generationsLeft <= 0) {
      setError('You have reached your generation limit. Please upgrade to continue.')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const repurposed = await repurposeContent({
        content: originalContent.trim(),
        platforms: targetPlatforms
      })
      
      setRepurposedContent(repurposed)
      
      // Update user generations left
      if (user.subscriptionTier === 'free') {
        setUser(prev => ({
          ...prev,
          generationsLeft: prev.generationsLeft - 1
        }))
      }
    } catch (err) {
      setError('Failed to repurpose content. Please try again.')
      console.error('Repurpose error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(repurposedContent)
  }

  const handleDownload = () => {
    const blob = new Blob([repurposedContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'repurposed-content.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <RefreshCw className="h-12 w-12 text-accent mr-3" />
          <h1 className="text-3xl font-semibold text-text-primary">Content Repurposing Assistant</h1>
        </div>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Transform your long-form content into platform-specific snippets. Maximize your reach across social media channels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Repurpose Your Content</h2>
            
            <div className="space-y-6">
              <InputTextarea
                label="Original Content *"
                placeholder="Paste your blog post, article, or long-form content here..."
                value={originalContent}
                onChange={(e) => setOriginalContent(e.target.value)}
                rows={8}
                resizable
                error={error && !originalContent.trim() ? 'Content is required' : ''}
              />

              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Target Platforms *
                </label>
                <div className="space-y-2">
                  {platforms.map((platform) => (
                    <label key={platform.id} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={targetPlatforms.includes(platform.id)}
                        onChange={() => handlePlatformChange(platform.id)}
                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-text-primary">{platform.label}</span>
                    </label>
                  ))}
                </div>
                {error && targetPlatforms.length === 0 && (
                  <p className="text-sm text-red-600 mt-1">Please select at least one platform</p>
                )}
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button
                onClick={handleRepurpose}
                loading={isLoading}
                disabled={user.subscriptionTier === 'free' && user.generationsLeft <= 0}
                className="w-full"
                size="lg"
              >
                <Upload className="h-5 w-5 mr-2" />
                Repurpose Content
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
          {repurposedContent ? (
            <TextAreaWithHeader
              title="Repurposed Content"
              content={repurposedContent}
              onCopy={handleCopy}
              onDownload={handleDownload}
            />
          ) : (
            <div className="card p-8 text-center">
              <RefreshCw className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-secondary mb-2">No content repurposed yet</h3>
              <p className="text-text-secondary">
                Paste your content and select platforms to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContentRepurposer