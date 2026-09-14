import { useState } from 'react'
import {QRCodeSVG} from 'qrcode.react'


const Upload = () => {
  const [content, setContent] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setCode('')
    setIsUploading(true)

    try {
      const response = await fetch(`http://192.168.31.145:8000/api/textClipboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })

      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to upload clipboard')
      
      setCode(String(result.content.code))
      setContent('')
    } catch (uploadError) {
      setError(uploadError.message)
    } finally {
      setIsUploading(false)
    }
  }

  const copyToClipboard = async ()=>{
    try{
      await navigator.clipboard.writeText(code)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000) // Reset the copied state after 2 seconds
    } catch (error) {
      console.error('Failed to copy code to clipboard:', error)
    }
  }

  return (
    <div className="flex flex-col items-center bg-gray-100 px-4 py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-lg bg-white p-6 shadow">
        <h1 className="mb-2 text-2xl font-bold">Upload clipboard</h1>
        <p className="mb-6 text-gray-600">Save text and share the generated code.</p>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Enter text here..."
          required
          rows="8"
          className="w-full resize-y rounded-md border border-gray-300 p-3"
        />
        <button
          type="submit"
          disabled={isUploading}
          className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </button>
        {code && (
          <div className="mt-6 flex flex-col items-center">
            <p className="mt-4 rounded-md bg-green-50 p-3 text-green-800">
              Your code: <strong>{code} </strong>

              <button
                type="button"
                className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white"
                onClick={copyToClipboard}
              >
                {isCopied ? 'Copied!' : 'Copy'}
              </button>
            </p>

            <h2 className="mt-4 text-lg font-semibold">
              Scan the QR code to retrieve your text
            </h2>

            <div className="mt-4">
              <QRCodeSVG
                value={`http://192.168.31.145:5173/retrieve/${code}`}
                size={200}
              />
            </div>
          </div>
        )}
        {error && <p className="mt-4 text-red-600">{error}</p>}

      </form>
    </div>
  )
}

export default Upload