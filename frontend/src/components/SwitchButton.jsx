import React from 'react'

const SwitchButton = (params) => {
    const upload = params.upload
    const setUpload = params.setUpload
  return (
    <div className="flex flex-row items-center gap-8 rounded-lg border border-[#24514d] bg-[#102b2b] p-4 shadow-lg shadow-[#061a1a]/30">
        <button
          onClick={() => setUpload(true)}
          className={`rounded-md px-4 py-2 text-[#102b2b] ${
            upload ? 'bg-[#24514d] text-[#9cc9c1]' : 'bg-teal-300 text-[#061a1a]'
          }`}
        >
          Upload
        </button>
        <button
          onClick={() => setUpload(false)}
          className={`rounded-md px-4 py-2 text-[#102b2b] ${
            upload ? 'bg-teal-300 text-[#061a1a]' : 'bg-[#24514d] text-[#9cc9c1]'
          }`}
        >
          Retrieve
        </button>
      </div>
  )
}

export default SwitchButton