import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import {QRCodeSVG} from 'qrcode.react'
import SwitchButton from '../components/SwitchButton.jsx'
import copyToClipboard from '../utils/copyToClipboard.js'

const UploadFile = () => {
    const [upload, setUpload] = useState(true)
    const [code, setCode] = useState('')
    const [retrieveCode, setRetrieveCode] = useState('')
    const [error, setError] = useState('')
    const [isUploading, setIsUploading] = useState(false)
    const [isRetrieving, setIsRetrieving] = useState(false)
    const [isCopied, setIsCopied] = useState(false)
    const [file, setFile] = useState(null)
    const [retrievedFileURL, setRetrievedFileURL] = useState('')
    const [retrievedFileName, setRetrievedFileName] = useState('')
    const { code: urlCode } = useParams()

    const HandleOnUpload = async (event) => {
        event.preventDefault()
        if(!file){
            setError('Please select a file to upload.')
            return
        }
        if(file.size > 10 * 1024 * 1024){
            setError('File size exceeds the 10MB limit. Please select a smaller file.')
            return
        }
        setIsUploading(true)
        setError('')
        setCode('')
        const formData = new FormData()
        formData.append('file', file)
        try{
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/fileClipboard`, {
                method: 'POST',
                body: formData
            })
            if(!response.ok){
                return setError('Failed to upload file. Please try again.')
            }
            const data = await response.json()
            setCode(String(data.content.code))
        }catch(err){
            setError( err.message || 'An error occurred while uploading the file.')
        }finally{
            setIsUploading(false)
        }
    }

    const retrieveFile = async (clipboardCode) => {
        setRetrievedFileURL('')
        setError('')
        setIsRetrieving(true)
        try{
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clipboard/${clipboardCode}`)
            if(!response.ok){
                return setError('Failed to retrieve file. Please try again.')
            }
            const data = await response.json()
            setRetrievedFileName(data.content.fileName)
            setRetrievedFileURL(data.content.fileUrl)
        }catch(err){
            setError( err.message || 'An error occurred while retrieving the file.')
        }finally{
            setIsRetrieving(false)
        }
    }

    const HandleOnRetrieve = (event) => {
        event.preventDefault()
        retrieveFile(retrieveCode)
    }
    const ChangeRetrieveCodeHandler = (event) => {
        setRetrieveCode(event.target.value.replace(/\D/g, '').slice(0, 6))
    }
    const InputChangeHandler = (event) => {
        const selectedFile = event.target.files[0];
        if(!selectedFile) return;
        setFile(selectedFile);
    }

    useEffect(()=>{
        if(urlCode){
            setRetrieveCode(urlCode)
            setUpload(false)
            retrieveFile(urlCode)
        }
    }, [urlCode])

  return (
    <div className="flex flex-col items-center bg-[#061a1a] px-4 py-12 text-[#ecfdf5] min-h-lvh gap-8">
        <SwitchButton upload={upload} setUpload={setUpload} />    
        {upload ? (
            <form onSubmit={HandleOnUpload} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
                <h1 className="mb-2 text-2xl font-bold">Upload File</h1>
                <p className="mb-6 text-[#9cc9c1]">Save File and share the generated code.</p>
                <input
                    onChange={InputChangeHandler}
                    type="file"
                    accept="*/*"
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
                            Scan the QR code to retrieve your file
                        </h2>

                        <div className="mt-4 p-2 bg-white rounded-lg shadow-lg">
                            <QRCodeSVG
                                value={`${import.meta.env.VITE_APP_URL}/file/${code}`}
                                size={200}
                            />
                        </div>
                    </div>
                )}
                {error && <p className="mt-4 text-red-600">{error }</p>}
            </form>
        ) : (
            <form onSubmit={HandleOnRetrieve} className="w-full max-w-lg rounded-lg border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30">
                <h1 className="mb-2 text-xl font-bold">Retrieve File</h1>
                <p className="mb-6 text-[#9cc9c1]">Enter the six-digit code for your saved file.</p>
                <input
                    value={retrieveCode}
                    onChange={ChangeRetrieveCodeHandler}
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
                {retrievedFileURL && (
                    <div className="mt-4 flex flex-col items-center">
                    <p className="mb-2 text-[#9cc9c1]">Preview is not available for this file type.</p>
                    <a
                        href={retrievedFileURL}
                        download={retrievedFileName}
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

export default UploadFile