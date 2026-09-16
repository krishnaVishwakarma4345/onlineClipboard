const copyToClipboard = async (params)=>{
  const setIsCopied = params.method
    try{
      await navigator.clipboard.writeText(params.data)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000) // Reset the copied state after 2 seconds
    } catch (error) {
      console.error('Failed to copy code to clipboard:', error)
    }
}

export default copyToClipboard