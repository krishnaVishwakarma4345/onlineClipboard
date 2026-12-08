import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {QRCodeSVG} from 'qrcode.react'
import SwitchButton from '../components/SwitchButton.jsx'
import copyToClipboard from '../utils/copyToClipboard.js'

const UploadText = () => {
  const [content, setContent] = useState('')
  const [retrievedContent, setRetrievedContent] = useState('')
  const [code, setCode] = useState('')
  const [retrieveCode, setRetrieveCode] = useState('')
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [upload, setUpload] = useState(true)
  const [isRetrieving, setIsRetrieving] = useState(false)
  const { code: urlCode } = useParams()

  const retrieveClipboard = async (clipboardCode) => {
    setError('')
    setContent('')
    setIsRetrieving(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clipboard/${clipboardCode}`)
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to retrieve clipboard')

      setRetrievedContent(result.content.content)
    } catch (retrieveError) {
      setError(retrieveError.message || 'An error occurred while retrieving the text.')
    } finally {
      setIsRetrieving(false)
    }
  }

  const handleSubmitRetrieve = (event) => {
    event.preventDefault()
    retrieveClipboard(retrieveCode)
  }

  useEffect(()=>{
    if(urlCode){
      setRetrieveCode(urlCode)
      setUpload(false)
      retrieveClipboard(urlCode)
    }
  },[urlCode])

  const handleSubmitUpload = async (event) => {
    event.preventDefault()
    setError('')
    setCode('')
    setIsUploading(true)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/textClipboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })

      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to upload clipboard')
      
      setCode(String(result.content.code))
      setContent('')
    } catch (uploadError) {
      setError(uploadError.message || 'An error occurred while uploading the text.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex min-h-lvh flex-col items-center gap-8 bg-[#061a1a] px-4 py-12 text-[#ecfdf5]">
      
      <SwitchButton upload={upload} setUpload={setUpload} />
      
      {upload ? <form onSubmit={handleSubmitUpload} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
        <h1 className="mb-2 text-2xl font-bold">Upload Text clipboard</h1>
        <p className="mb-6 text-[#9cc9c1]">Save text and share the generated code.</p>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Enter text here..."
          required
          rows="8"
          className="w-full resize-y rounded-md border border-[#35615c] bg-[#061a1a] p-3 text-[#ecfdf5] placeholder:text-[#6f9f97]"
        />
        <button
          type="submit"
          disabled={isUploading}
          className="mt-4 rounded-md bg-teal-300 px-4 py-2 font-semibold text-[#061a1a] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </button>
        {code && (
          <div className="mt-6 flex flex-col items-center">
            <p className="mt-4 rounded-md bg-amber-400/15 p-3 text-amber-200">
              Your code: <strong>{code} </strong>

              <button
                type="button"
                className="mt-4 rounded-md bg-teal-300 px-4 py-2 font-semibold text-[#061a1a]"
                onClick={() => copyToClipboard({ data: code, method: setIsCopied })}
              >
                {isCopied ? 'Copied!' : 'Copy'}
              </button>
            </p>

            <h2 className="mt-4 text-lg font-semibold">
              Scan the QR code to retrieve your text
            </h2>

            <div className="mt-4 p-2 bg-white rounded-lg shadow-lg">
              <QRCodeSVG
                value={`${import.meta.env.VITE_APP_URL}/text/${code}`}
                size={200}
              />
            </div>
          </div>
        )}
        {error && <p className="mt-4 text-red-600">{error}</p>}

      </form> 
      : 
      <form onSubmit={handleSubmitRetrieve} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
        <h1 className="mb-2 text-2xl font-bold">Retrieve clipboard</h1>
        <p className="mb-6 text-[#9cc9c1]">Enter the six-digit code for your saved text.</p>
        <input
          value={retrieveCode}
          onChange={(event) => setRetrieveCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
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
        {retrievedContent && <div className="mt-4 whitespace-pre-wrap rounded-md bg-[#061a1a] p-3 font-sans text-[#b7e3d9]">
          <pre className="mt-4 whitespace-pre-wrap rounded-md bg-[#061a1a] p-3 font-sans text-[#b7e3d9]">{retrievedContent}</pre>
          <button type="button" className="mt-4 rounded-md bg-teal-300 px-4 py-2 font-semibold text-[#061a1a] " onClick={ () => copyToClipboard({ data: retrievedContent, method: setIsCopied }) }>{isCopied?'Copied!':'Copy'}</button></div>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
      </form> }
    </div>
  )
}

export default UploadText