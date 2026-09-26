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
        setIsUploading(true)
        setError('')
        setCode('')
        const formData = new FormData()
        formData.append('file', file)
        try{
            const response = await fetch(`http://192.168.31.145:8000/api/fileClipboard`, {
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
            const response = await fetch(`http://192.168.31.145:8000/api/clipboard/${clipboardCode}`)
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
    <div className="flex flex-col items-center bg-slate-950 px-4 py-12 text-slate-100 min-h-lvh gap-8">
        <SwitchButton upload={upload} setUpload={setUpload} />    
        {upload ? (
            <form onSubmit={HandleOnUpload} className="w-full max-w-lg rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <h1 className="mb-2 text-2xl font-bold">Upload File</h1>
                <p className="mb-6 text-slate-400">Save File and share the generated code.</p>
                <input
                    onChange={InputChangeHandler}
                    type="file"
                    accept="*/*"
                    className="w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-slate-300 file:mr-4 file:rounded-md file:border-0 file:bg-cyan-400 file:px-3 file:py-2 file:font-semibold file:text-slate-950"
                />
                
                <button
                    type="submit"
                    disabled={isUploading}
                    className="mt-4 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isUploading ? 'Uploading...' : 'Upload'}
                </button>
                {code && (
                    <div className="mt-6 flex flex-col items-center">
                        <p className="mt-4 rounded-md bg-cyan-400/15 p-3 text-cyan-300">
                            Your code: <strong>{code} </strong>

                            <button
                                type="button"
                                className="mt-4 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950"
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
                                value={`http://192.168.31.145:5173/file/${code}`}
                                size={200}
                            />
                        </div>
                    </div>
                )}
                {error && <p className="mt-4 text-red-600">{error }</p>}
            </form>
        ) : (
            <form onSubmit={HandleOnRetrieve} className="w-full max-w-lg rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <h1 className="mb-2 text-xl font-bold">Retrieve File</h1>
                <p className="mb-6 text-slate-400">Enter the six-digit code for your saved file.</p>
                <input
                    value={retrieveCode}
                    onChange={ChangeRetrieveCodeHandler}
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    placeholder="123456"
                    required
                    className="w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-slate-100 placeholder:text-slate-500"
                />
                <button
                    type="submit"
                    disabled={isRetrieving}
                    className="mt-4 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isRetrieving ? 'Retrieving...' : 'Retrieve'}
                </button>
                {retrievedFileURL && (
                    <div className="mt-4 flex flex-col items-center">
                    <p className="mb-2 text-slate-400">Preview is not available for this file type.</p>
                    <a
                        href={retrievedFileURL}
                        download={retrievedFileName}
                        className="mt-2 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-500"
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