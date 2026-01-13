import React from 'react'

interface TopicHeaderProps {
  title: string;
  description: string;
  trackTitle?: string;
  levelTitle?: string;
  duration?: string;
}

const TopicHeader = ({ 
  title, 
  description, 
  trackTitle, 
  levelTitle,
  duration 
}: TopicHeaderProps) => {
  return (
    <div className="mb-8">
      {trackTitle && levelTitle && (
        <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>{trackTitle}</li>
            <li>/</li>
            <li>{levelTitle}</li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{title}</li>
          </ol>
        </nav>
      )}
      
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        {title}
      </h1>
      
      <p className="text-lg sm:text-xl text-gray-600 mb-4 leading-relaxed">
        {description}
      </p>
      
      {duration && (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Duration: {duration}</span>
        </div>
      )}
    </div>
  )
}

export default TopicHeader

