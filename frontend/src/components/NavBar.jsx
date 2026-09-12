import React from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <div>
        <nav className="bg-gray-800 text-white p-4">
            <div className="container mx-auto">
                <div className="flex items-center justify-center space-x-16">
                    <div className="text-xl font-bold">Universal Clipboard</div>
                    <div className="flex space-x-4">
                        <Link to="/" className="hover:text-gray-300">Upload</Link>
                        <Link to="/retrieve" className="hover:text-gray-300">Retrieve</Link>
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default NavBar