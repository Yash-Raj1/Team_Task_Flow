import { useState } from 'react'
import { callGemini } from '../api/geminiClient'

export function useAI() {
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function run(prompt) {
    setLoading(true)
    setError('')
    setResult('')
    try {
      const text = await callGemini(prompt)
      setResult(text)
    } catch (err) {
      setError(err.message || 'Something went wrong with the AI request.')
    } finally {
      setLoading(false)
    }
  }

  function clear() {
    setResult('')
    setError('')
  }

  return { result, loading, error, run, clear }
}
