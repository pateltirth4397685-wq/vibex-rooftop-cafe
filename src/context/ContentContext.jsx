import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import defaultContent from '../data/defaultContent'

const ContentContext = createContext(null)
const DRAFT_KEY = 'vibex-content-draft-v1'

// Deep merge so new default fields still appear after older saved drafts.
function merge(base, extra) {
  if (!extra || typeof extra !== 'object' || Array.isArray(extra)) return extra ?? base
  const out = { ...base }
  for (const k of Object.keys(extra)) {
    const b = base?.[k]
    out[k] = b && typeof b === 'object' && !Array.isArray(b) ? merge(b, extra[k]) : extra[k]
  }
  return out
}

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => merge(defaultContent, readDraft()))
  const [hasDraft, setHasDraft] = useState(() => !!readDraft())

  // Load published content (public/content.json) if the owner uploaded one.
  useEffect(() => {
    if (readDraft()) return
    fetch('/content.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setContent(merge(defaultContent, data)))
      .catch(() => {})
  }, [])

  const save = useCallback((next) => {
    setContent(next)
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next))
      setHasDraft(true)
    } catch {
      /* storage full or blocked */
    }
  }, [])

  const resetDraft = useCallback(() => {
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {}
    setHasDraft(false)
    setContent(defaultContent)
    fetch('/content.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setContent(merge(defaultContent, data)))
      .catch(() => {})
  }, [])

  return (
    <ContentContext.Provider value={{ content, save, resetDraft, hasDraft }}>
      {children}
    </ContentContext.Provider>
  )
}

export const useContent = () => useContext(ContentContext)
