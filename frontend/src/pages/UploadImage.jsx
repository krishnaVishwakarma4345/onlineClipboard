import React from 'react'

const UploadImage = () => {
    const [code, setCode] = React.useState('')
    const [error, setError] = React.useState('')
    const [isUploading, setIsUploading] = React.useState(false)
    const [isCopied, setIsCopied] = React.useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()  
    }

  return (
    <div className="flex flex-col items-center bg-slate-950 px-4 py-12 text-slate-100 min-h-lvh">
      upload image page
    </div>
  )
}

export default UploadImage