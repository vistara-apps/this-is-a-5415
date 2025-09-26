import React from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

function FeatureCard({ icon: Icon, title, description, link, highlighted = false, disabled = false }) {
  const cardClasses = clsx(
    'card p-6 transition-all duration-200 hover:shadow-dropdown',
    {
      'ring-2 ring-accent': highlighted,
      'opacity-50 cursor-not-allowed': disabled,
      'hover:scale-105 cursor-pointer': !disabled,
    }
  )

  const content = (
    <div className={cardClasses}>
      <div className="flex items-start space-x-4">
        <div className={clsx('p-3 rounded-lg', highlighted ? 'bg-accent' : 'bg-primary')}>
          <Icon className={clsx('h-6 w-6', highlighted ? 'text-white' : 'text-white')} />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
          <p className="text-text-secondary text-sm leading-6">{description}</p>
        </div>
      </div>
    </div>
  )

  if (disabled) {
    return content
  }

  return <Link to={link}>{content}</Link>
}

export default FeatureCard