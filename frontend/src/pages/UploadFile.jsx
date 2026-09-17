import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import {QRCodeSVG} from 'qrcode.react'
import SwitchButton from '../components/SwitchButton.jsx'
import copyToClipboard from '../utils/copyToClipboard.js'

const UploadFile = () => {
    const [upload, setUpload] = useState(true)
    const [code, setCode] = useState('')
    const [error, setError] = useState('')
    const [isUploading, setIsUploading] = useState(false)
    const [isRetrieving, setIsRetrieving] = useState(false)
    const [isCopied, setIsCopied] = useState(false)
    const [file, setFile] = useState(null)
    const [fileURL, setFileURL] = useState('')
    const [retrievedFileURL, setRetrievedFileURL] = useState('')
    const { code: urlCode } = useParams()
  return (
    <div className="flex flex-col items-center bg-slate-950 px-4 py-12 text-slate-100 min-h-lvh gap-8">
        <SwitchButton upload={upload} setUpload={setUpload} />    
        {upload ? (
            <form className="w-full max-w-lg rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <h1 className="mb-2 text-2xl font-bold">Upload File</h1>
                <p className="mb-6 text-slate-400">Save File and share the generated code.</p>
                <input
                    onChange={(event) => {}}
                    type="file"
                    accept="file/*"
                    className="w-full rounded-md border border-slate-700 bg-slate-950 p-3 text-slate-300 file:mr-4 file:rounded-md file:border-0 file:bg-cyan-400 file:px-3 file:py-2 file:font-semibold file:text-slate-950"
                />
                {fileURL && (
                    <div className="mt-4 flex flex-col items-center">
                        <p className="mb-2 text-slate-400">Selected File:</p>
                        <img src={fileURL} alt="Selected" className="max-h-48 rounded-md border border-slate-600" />
                    </div>
                )}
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
                            Scan the QR code to retrieve your image
                        </h2>

                        <div className="mt-4 p-2 bg-white rounded-lg shadow-lg">
                            <QRCodeSVG
                                value={`http://192.168.31.145:5173/retrieve/${code}`}
                                size={200}
                            />
                        </div>
                    </div>
                )}
                {error && <p className="mt-4 text-red-600">{error }</p>}
            </form>
        ) : (
            <form className="w-full max-w-lg rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <h1 className="mb-2 text-xl font-bold">Retrieve File</h1>
                <p className="mb-6 text-slate-400">Enter the six-digit code for your saved file.</p>
                <input
                    value={code}
                    onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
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
                    <p className="mb-2 text-slate-400">Retrieved File:</p>
                    <img src={retrievedFileURL} alt="Retrieved" className="max-h-80 rounded-md border border-slate-600" />
                    </div>
                )}
                {error && <p className="mt-4 text-red-600">{error}</p>} 
            </form>
        )}    
    </div>
  )
}

export default UploadFile