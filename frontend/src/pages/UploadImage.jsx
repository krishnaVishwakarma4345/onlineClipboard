import React, {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import SwitchButton from '../components/SwitchButton.jsx'
import copyToClipboard from '../utils/copyToClipboard.js'

const UploadImage = () => {
    const [code, setCode] = useState('')
    const [retrieveCode, setRetrieveCode] = useState('')
    const [error, setError] = useState('')
    const [isUploading, setIsUploading] = useState(false)
    const [isCopied, setIsCopied] = useState(false)
    const [upload, setUpload] = useState(true)
    const [imageFile, setImageFile] = useState(null)
    const [imageURL, setImageURL] = useState('')
    const [isRetrieving, setIsRetrieving] = useState(false)
    const [retrievedImageURL, setRetrievedImageURL] = useState('')
    const [retrievedImageName, setRetrievedImageName] = useState('')
    const { code: urlCode } = useParams()

    const handleSubmitUpload = async (event) => {
        event.preventDefault()  
        if (!imageFile) {
            setError('Please select an image to upload.')
            return
        }
        setIsUploading(true)
        setError('')
        setCode('')
        const formData = new FormData()
        formData.append('image', imageFile)
        try{
          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/imageClipboard`, {
            method: 'POST',
            body: formData
          })
          const data = await response.json()
          if (!response.ok) {
            return setError(data.message || 'Failed to upload image. Please try again.')
          }
          setCode(String(data.content.code))
        }catch(err){
          setError(err.message || 'Unable to upload image')
        }finally{
          setIsUploading(false)
        }
    }
    const handleSubmitRetrieve = (event) => {
        event.preventDefault()
        setRetrievedImageURL('')
        retrieveImage(retrieveCode)
    }
    const retrieveImage = async (clipboardCode) => {
        setError('')
        setIsRetrieving(true)
        try{
          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clipboard/${clipboardCode}`)
          if (!response.ok){
            return setError('Failed to retrieve image. Please check the code and try again.')
          }
          const data = await response.json()
          setRetrievedImageName(data.content.fileName)
          setRetrievedImageURL(data.content.fileUrl)
        }catch(err){
          setError(err.message || 'Unable to retrieve image')
        }finally{
          setIsRetrieving(false)
        }
    }
    const imageChangeHandler = (event) =>{
      const file = event.target.files[0]
      if(!file) return
      setImageFile(file)
    }
    useEffect(() => {
        if (!imageFile) {
          setImageURL('')
          return
        }
        const url = URL.createObjectURL(imageFile)
        setImageURL(url)
        return () => URL.revokeObjectURL(url)
    }, [imageFile])

    useEffect(()=>{
      if(!urlCode) return
      setRetrieveCode(urlCode)
      setUpload(false)
      setRetrievedImageURL('')
      retrieveImage(urlCode)
    }, [urlCode])

  return (
    <div className="flex flex-col items-center bg-[#061a1a] px-4 py-12 text-[#ecfdf5] min-h-lvh gap-8">
      <SwitchButton upload={upload} setUpload={setUpload} />
      {upload ? (
        <form onSubmit={handleSubmitUpload} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
          <h1 className="mb-2 text-2xl font-bold">Upload Image</h1>
          <p className="mb-6 text-[#9cc9c1]">Save Image and share the generated code.</p>
          <input
            onChange={imageChangeHandler}
            type="file"
            accept="image/*"
            className="w-full rounded-md border border-[#35615c] bg-[#061a1a] p-3 text-[#b7e3d9] file:mr-4 file:rounded-md file:border-0 file:bg-teal-300 file:px-3 file:py-2 file:font-semibold file:text-[#061a1a]"
          />
          {imageURL && (
            <div className="mt-4 flex flex-col items-center">
              <p className="mb-2 text-[#9cc9c1]">Selected Image:</p>
              <img src={imageURL} alt="Selected" className="max-h-48 rounded-md border border-[#527a73]" />
            </div>
          )}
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
                Scan the QR code to retrieve your image
              </h2>

              <div className="mt-4 p-2 bg-white rounded-lg shadow-lg">
                <QRCodeSVG
                  value={`${import.meta.env.VITE_APP_URL}/image/${code}`}
                  size={200}
                />
              </div>
            </div>
          )}
          {error && <p className="mt-4 text-red-600">{error }</p>}

        </form>
      ) : (
        <form onSubmit={handleSubmitRetrieve} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
          <h1 className="mb-2 text-xl font-bold">Retrieve Image</h1>
          <p className="mb-6 text-[#9cc9c1]">Enter the six-digit code for your saved image.</p>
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
          {retrievedImageURL && (
            <div className="mt-4 flex flex-col items-center">
              <p className="mb-2 text-[#9cc9c1]">Retrieved Image:</p>
              <img src={retrievedImageURL} alt="Retrieved" className="max-h-80 rounded-md border border-[#527a73]" />
              <a
                href={retrievedImageURL}
                download={retrievedImageName}
                className="mt-2 rounded-md bg-teal-300 px-4 py-2 font-semibold text-[#061a1a] hover:bg-teal-400"
              >
                Download
              </a>
            </div>
          )}
          {error && <p className="mt-4 text-red-600">{error}</p>} 
        </form>
      )}
    </div>
  )
}

export default UploadImage