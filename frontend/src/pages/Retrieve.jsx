import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const Retrieve = () => {
  const [code, setCode] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [isRetrieving, setIsRetrieving] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const { code: urlCode } = useParams()

  const retrieveClipboard = async (clipboardCode) => {
    setError('')
    setContent('')
    setIsRetrieving(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clipboard/${clipboardCode}`)
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to retrieve clipboard')

      setContent(result.content.content)
    } catch (retrieveError) {
      setError(retrieveError.message)
    } finally {
      setIsRetrieving(false)
    }
  }

  const copyToClipboard = async ()=>{
    try{
      await navigator.clipboard.writeText(content)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000) // Reset the copied state after 2 seconds
    } catch (error) {
      console.error('Failed to copy code to clipboard:', error)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    retrieveClipboard(code)
  }

  useEffect(()=>{
    if(urlCode){
      setCode(urlCode)
      retrieveClipboard(urlCode)
    }
  },[urlCode])

  return (
    <div className="flex flex-col items-center bg-[#061a1a] px-4 py-12 text-[#ecfdf5] min-h-lvh">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
        <h1 className="mb-2 text-2xl font-bold">Retrieve clipboard</h1>
        <p className="mb-6 text-[#9cc9c1]">Enter the six-digit code for your saved text.</p>
        <input
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
          inputMode="numeric"
          pattern="[0-9]{6}"
          placeholder="123456"
          required
          className="w-full rounded-md border border-[#35615c] bg-[#061a1a] p-3 text-[#ecfdf5] placeholder:text-[#6f9f97]"
        />
        <button
          type="submit"
          disabled={isRetrieving}
          className="mt-4 rounded-md bg-teal-300 px-4 py-2 font-semibold text-[#061a1a] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRetrieving ? 'Retrieving...' : 'Retrieve'}
        </button>
        {content && <pre className="mt-4 whitespace-pre-wrap rounded-md bg-[#061a1a] p-3 font-sans text-[#b7e3d9]">{content} <button type="button" className="mt-4 rounded-md bg-teal-300 px-4 py-2 font-semibold text-[#061a1a] " onClick={copyToClipboard}>{isCopied?'Copied!':'Copy'}</button></pre>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
      </form>
    </div>
  )
}

export default Retrieve