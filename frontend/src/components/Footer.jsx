import React from 'react'

const Footer = () => {
  return (
    <div>
        {/* //create a responsive footer for online clipboard app */}
        <footer className="bg-gray-800 text-white p-4">
            {/* add contact details and gmail */}
            <div className="container mx-auto">
                <div className="flex items-center justify-center">
                    <p>Contact: 123-456-7890</p>
                </div>
            </div>
            
            <div className="container mx-auto">
                <div className="flex items-center justify-center">
                    <p>Gmail: info@universalclipboard.com</p>
                </div>
            </div>
            <div className="container mx-auto">
                <div className="flex items-center justify-center">
                    <p>&copy; 2026 Universal Clipboard. All rights reserved.</p>
                </div>
            </div>
        </footer>
    </div>
  )
}

export default Footer