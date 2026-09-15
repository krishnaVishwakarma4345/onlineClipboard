import React from 'react'

const SwitchButton = (params) => {
    const upload = params.upload
    const setUpload = params.setUpload
  return (
    <div className="flex flex-row items-center gap-8 rounded-lg border border-slate-800 bg-slate-900 p-4 shadow-lg shadow-slate-950/30">
        <button
          onClick={() => setUpload(true)}
          className={`rounded-md px-4 py-2 text-white ${
            !upload ? 'bg-slate-800 text-slate-400' : 'bg-cyan-400 text-slate-950'
          }`}
        >
          Upload
        </button>
        <button
          onClick={() => setUpload(false)}
          className={`rounded-md px-4 py-2 text-white ${
            !upload ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-400'
          }`}
        >
          Retrieve
        </button>
      </div>
  )
}

export default SwitchButton