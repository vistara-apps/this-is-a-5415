import React, { useState } from 'react'
import { MessageSquare, Zap } from 'lucide-react'
import InputTextarea from '../components/InputTextarea'
import Button from '../components/Button'
import TextAreaWithHeader from '../components/TextAreaWithHeader'
import { generateCommentPrompts } from '../utils/aiService'

function CommentPrompts({ user, setUser }) {
  const [contentTopic, setContentTopic] = useState('')
  const [contentType, setContentType] = useState('general')
  const [generatedPrompts, setGeneratedPrompts] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const contentTypes = [
    { id: 'general', label: 'General Content' },
    { id: 'educational', label: 'Educational/Tutorial' },
    { id: 'personal', label: 'Personal Story' },
    { id: 'business', label: 'Business/Professional' },
    { id: 'entertainment', label: 'Entertainment' },
  ]

  const handleGenerate = async () => {
    if (!contentTopic.trim()) {
      setError('Please describe your content topic')
      return
    }

    if (user.subscriptionTier === 'free' && user.generationsLeft <= 0) {
      setError('You have reached your generation limit. Please upgrade to continue.')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const prompts = await generateCommentPrompts({
        topic: contentTopic.trim(),
        contentType
      })
      
      setGeneratedPrompts(prompts)
      
      // Update user generations left
      if (user.subscriptionTier === 'free') {
        setUser(prev => ({
          ...prev,
          generationsLeft: prev.generationsLeft - 1
        }))
      }
    } catch (err) {
      setError('Failed to generate comment prompts. Please try again.')
      console.error('Prompt generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompts)
  }

  const handleDownload = () => {
    const blob = new Blob([generatedPrompts], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'comment-prompts.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <MessageSquare className="h-12 w-12 text-accent mr-3" />
          <h1 className="text-3xl font-semibold text-text-primary">Comment Prompt Generator</h1>
        </div>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Create engaging questions and prompts to boost audience interaction. Turn your content into conversation starters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Generate Comment Prompts</h2>
            
            <div className="space-y-4">
              <InputTextarea
                label="Content Topic/Description *"
                placeholder="e.g., a post about morning routines for productivity, a video about learning guitar, an article about sustainable living tips..."
                value={contentTopic}
                onChange={(e) => setContentTopic(e.target.value)}
                rows={4}
                error={error && !contentTopic.trim() ? 'Content topic is required' : ''}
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
                  {contentTypes.map((type) => (
                    <option key={type.id} value={type.id}>{type.label}</option>
                  ))}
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
                <Zap className="h-5 w-5 mr-2" />
                Generate Prompts
              </Button>

              {user.subscriptionTier === 'free' && (
                <p className="text-xs text-text-secondary text-center">
                  {user.generationsLeft} generations remaining
                </p>
              )}
            </div>
          </div>

          {/* Tips Card */}
          <div className="card p-6 bg-blue-50 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Tips for Better Prompts</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>• Be specific about your content topic</li>
              <li>• Mention your target audience if relevant</li>
              <li>• Include the main takeaway or lesson</li>
              <li>• Think about what would spark discussion</li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {generatedPrompts ? (
            <TextAreaWithHeader
              title="Generated Comment Prompts"
              content={generatedPrompts}
              onCopy={handleCopy}
              onDownload={handleDownload}
            />
          ) : (
            <div className="card p-8 text-center">
              <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-secondary mb-2">No prompts generated yet</h3>
              <p className="text-text-secondary">
                Describe your content and click "Generate Prompts" to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CommentPrompts