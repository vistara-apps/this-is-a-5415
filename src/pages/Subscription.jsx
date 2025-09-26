import React from 'react'
import { Check, Crown, Sparkles } from 'lucide-react'
import Button from '../components/Button'

function Subscription({ user, setUser }) {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        '3 AI generations per month',
        'Basic idea generation',
        'Content repurposing',
        'Comment prompts',
        'Standard support'
      ],
      limitations: [
        'Limited generations',
        'No priority support',
        'Basic features only'
      ],
      current: user.subscriptionTier === 'free'
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      features: [
        'Unlimited AI generations',
        'Advanced idea generation',
        'Multi-platform repurposing',
        'Custom comment prompts',
        'Priority support',
        'Export to multiple formats',
        'Advanced analytics',
        'Team collaboration'
      ],
      popular: true,
      current: user.subscriptionTier === 'pro'
    },
    {
      name: 'Premium',
      price: '$49',
      period: 'per month',
      features: [
        'Everything in Pro',
        'Custom AI training',
        'White-label solution',
        'API access',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced reporting',
        'Enterprise support'
      ],
      current: user.subscriptionTier === 'premium'
    }
  ]

  const handleUpgrade = (planName) => {
    // Simulate subscription upgrade
    setUser(prev => ({
      ...prev,
      subscriptionTier: planName.toLowerCase(),
      generationsLeft: planName.toLowerCase() === 'free' ? 3 : 999
    }))
    
    alert(`Successfully upgraded to ${planName} plan!`)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-text-primary mb-4">Choose Your Plan</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Unlock the full potential of AI-powered content creation. Start free and scale as you grow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`card p-8 relative ${
              plan.popular ? 'ring-2 ring-accent scale-105' : ''
            } ${plan.current ? 'bg-blue-50 border-blue-200' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <Crown className="h-4 w-4 mr-1" />
                  Most Popular
                </span>
              </div>
            )}

            {plan.current && (
              <div className="absolute -top-3 right-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Current Plan
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-text-primary mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                <span className="text-text-secondary ml-2">/{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <Check className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-text-primary">{feature}</span>
                </li>
              ))}
            </ul>

            {plan.limitations && (
              <div className="mb-6">
                <h4 className="text-sm font-medium text-text-secondary mb-2">Limitations:</h4>
                <ul className="space-y-1">
                  {plan.limitations.map((limitation) => (
                    <li key={limitation} className="text-xs text-text-secondary">
                      • {limitation}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Button
              onClick={() => handleUpgrade(plan.name)}
              variant={plan.popular ? 'accent' : plan.current ? 'secondary' : 'primary'}
              className="w-full"
              disabled={plan.current}
            >
              {plan.current ? 'Current Plan' : `Upgrade to ${plan.name}`}
            </Button>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="card p-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-6 text-center">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-text-primary mb-2">How do generations work?</h3>
            <p className="text-sm text-text-secondary">
              Each time you use our AI features (idea generation, content repurposing, or comment prompts), 
              it counts as one generation. Free users get 3 per month, Pro and Premium users get unlimited.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-text-secondary">
              Yes! You can cancel your subscription at any time. You'll continue to have access to your 
              paid features until the end of your current billing period.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">What payment methods do you accept?</h3>
            <p className="text-sm text-text-secondary">
              We accept all major credit cards, PayPal, and bank transfers for annual plans. 
              All payments are processed securely through Stripe.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">Is there a free trial?</h3>
            <p className="text-sm text-text-secondary">
              Our free plan serves as a trial - no credit card required! You get 3 generations 
              to test all our features before deciding to upgrade.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Subscription