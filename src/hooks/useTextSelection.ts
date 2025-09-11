import { useEffect, useState, useCallback } from 'react'

interface TextSelection {
  text: string
  source: string
  timestamp: Date
}

export default function useTextSelection() {
  const [selectedText, setSelectedText] = useState<TextSelection | null>(null)
  const [highlightedTexts, setHighlightedTexts] = useState<TextSelection[]>([])

  const handleTextSelection = useCallback(() => {
    const selection = window.getSelection()
    if (!selection || selection.isCollapsed) return

    const text = selection.toString().trim()
    if (text.length < 3) return

    const range = selection.getRangeAt(0)
    const container = range.commonAncestorContainer
    
    let source = 'Document'
    const element = container.nodeType === Node.TEXT_NODE 
      ? container.parentElement 
      : container as HTMLElement
    
    if (element) {
      const stageElement = element.closest('[data-stage]')
      if (stageElement) {
        source = stageElement.getAttribute('data-stage') || 'Stage'
      } else if (element.closest('.chat-panel')) {
        source = 'Chat'
      } else if (element.closest('.sidebar')) {
        source = 'Sidebar'
      } else if (element.closest('.dashboard')) {
        source = 'Dashboard'
      }
    }

    const newSelection: TextSelection = {
      text,
      source,
      timestamp: new Date()
    }

    setSelectedText(newSelection)
    
    if (text.length > 10) {
      const highlightWrapper = document.createElement('mark')
      highlightWrapper.className = 'user-highlight'
      highlightWrapper.setAttribute('data-highlight-id', `highlight-${Date.now()}`)
      highlightWrapper.setAttribute('data-highlight-text', text)
      highlightWrapper.setAttribute('data-highlight-source', source)
      
      try {
        range.surroundContents(highlightWrapper)
        setHighlightedTexts(prev => [...prev, newSelection])
      } catch (e) {
        console.warn('Could not highlight text:', e)
      }
    }
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedText(null)
    window.getSelection()?.removeAllRanges()
  }, [])

  const clearHighlights = useCallback(() => {
    const highlights = document.querySelectorAll('mark.user-highlight')
    highlights.forEach(highlight => {
      const parent = highlight.parentNode
      while (highlight.firstChild) {
        parent?.insertBefore(highlight.firstChild, highlight)
      }
      parent?.removeChild(highlight)
    })
    setHighlightedTexts([])
  }, [])

  useEffect(() => {
    let timeout: NodeJS.Timeout

    const handleMouseUp = () => {
      clearTimeout(timeout)
      timeout = setTimeout(handleTextSelection, 100)
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        clearTimeout(timeout)
        timeout = setTimeout(handleTextSelection, 100)
      }
    }

    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('keyup', handleKeyUp)

    return () => {
      clearTimeout(timeout)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('keyup', handleKeyUp)
    }
  }, [handleTextSelection])

  return {
    selectedText,
    highlightedTexts,
    clearSelection,
    clearHighlights
  }
}