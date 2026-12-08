import React, {useState, useEffect} from 'react'
import SwitchButton from '../components/SwitchButton.jsx'
import copyToClipboard from '../utils/copyToClipboard.js'
import { QRCodeSVG } from 'qrcode.react'
import { useParams } from 'react-router-dom'

const UploadVideo = () => {
  const [upload, setUpload] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isRetrieving, setIsRetrieving] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [code, setCode] = useState('');
  const [retrieveCode, setRetrieveCode] = useState('');
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [retrievedURL, setRetrievedURL] = useState('');
  const [retrievedFileName, setRetrievedFileName] = useState('');
  const {code: urlCode} = useParams()

  const retrieveFile = async (clipboardCode)=>{
    setError('')
    setIsRetrieving(true)
    setRetrievedURL('')
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clipboard/${clipboardCode}`) 
      const data = await response.json();
      if(!response.ok){
        return setError('Failed to retrieve video. Please try again.')
      } 
      setRetrievedFileName(data.content.fileName)
      setRetrievedURL(data.content.fileUrl)
    } catch (error) {
      setError(error.message || 'An error occurred while retrieving the video.')  
    }finally{
      setIsRetrieving(false);
    }

  }

  const HandleSubmitUpload = async (event)=> {
    event.preventDefault()
    if(!file){
      return setError('Please select a video to upload.')
    }
    if(file.size > 50 * 1024 * 1024) { // 50MB limit
      return setError('Video size exceeds the 50MB limit. Please select a smaller video.')
    }
    setCode('')
    setError('')
    setIsUploading(true)
    try {
      const formdata = new FormData();
      formdata.append('video',file);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/videoClipboard`,{
        method:"POST",
        body: formdata
      })  
      const data = await response.json();
      if(!response.ok){
        return setError(data.message || 'Failed to upload video. Please try again.')
      }
      setCode(String(data.content.code));
    } catch (error) {
      setError( error.message || 'An error occurred while uploading the video.')  
    } finally{
      setIsUploading(false)
    } 
  }

  const HandleSubmitRetrieve = (event)=> {
    event.preventDefault();
    retrieveFile(retrieveCode);
  }

  const InputChangeHandler = (event)=> {
    const selectedFile = event.target.files[0];
    if(!selectedFile) return;
    setFile(selectedFile)
  }

  useEffect(()=>{
    if(urlCode){
      setUpload(false)
      setRetrieveCode(urlCode)
      retrieveFile(urlCode)
    }
  },[urlCode])

  return (
    <div className="flex flex-col items-center bg-[#061a1a] px-4 py-12 text-[#ecfdf5] min-h-lvh gap-8">
      <SwitchButton upload={upload} setUpload={setUpload} />
      {upload ? (
        <form onSubmit={HandleSubmitUpload} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
          <h1 className="mb-2 text-2xl font-bold">Upload Video</h1>
          <p className="mb-6 text-[#9cc9c1]">Save Video and share the generated code.</p>
          <input
              onChange={InputChangeHandler}
              type="file"
              accept="video/*"
              className="w-full rounded-md border border-[#35615c] bg-[#061a1a] p-3 text-[#b7e3d9] file:mr-4 file:rounded-md file:border-0 file:bg-teal-300 file:px-3 file:py-2 file:font-semibold file:text-[#061a1a]"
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
                    Scan the QR code to retrieve your video
                </h2>

                <div className="mt-4 p-2 bg-white rounded-lg shadow-lg">
                    <QRCodeSVG
                        value={`${import.meta.env.VITE_APP_URL}/video/${code}`}
                        size={200}
                    />
                </div>
            </div>
          )}
          {error && <p className="mt-4 text-red-600">{error }</p>}
        </form>
      ):(
        <form onSubmit={HandleSubmitRetrieve} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
          <h1 className="mb-2 text-xl font-bold">Retrieve Video</h1>
          <p className="mb-6 text-[#9cc9c1]">Enter the six-digit code for your saved video.</p>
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
          {retrievedURL && (
            <div className="mt-4 flex flex-col items-center">
              <p className="mb-2 text-[#9cc9c1]">Retrieved Video:</p>
              <video src={retrievedURL} controls className="max-h-80 rounded-md border border-[#527a73]" />
              <a
                href={retrievedURL}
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

export default UploadVideo