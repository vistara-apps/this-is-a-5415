import React from 'react'
import { Copy, Download } from 'lucide-react'
import Button from './Button'

function TextAreaWithHeader({ title, content, onCopy, onDownload }) {
  return (
    <div className="card overflow-hidden">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-sm font-medium text-text-primary">{title}</h3>
        <div className="flex space-x-2">
          {onCopy && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onCopy}
              className="text-xs"
            >
              <Copy className="h-3 w-3 mr-1" />
              Copy
            </Button>
          )}
          {onDownload && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onDownload}
              className="text-xs"
            >
              <Download className="h-3 w-3 mr-1" />
              Download
            </Button>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="bg-surface rounded border border-gray-200 p-3 max-h-64 overflow-y-auto">
          <pre className="text-sm text-text-primary whitespace-pre-wrap">{content}</pre>
        </div>
      </div>
    </div>
  )
}

export default TextAreaWithHeader