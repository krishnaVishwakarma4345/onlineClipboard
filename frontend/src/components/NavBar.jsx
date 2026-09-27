import React from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <div>
        <nav className="border-b border-[#24514d] bg-[#061a1a] p-4 text-[#ecfdf5]">
            <div className="container mx-auto px-2">
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
                    <div className="text-xl font-bold text-teal-300">Universal Clipboard</div>
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                        <Link to="/" className="hover:text-teal-200">Home</Link>
                        <Link to="/text" className="hover:text-teal-200">Text</Link>
                        <Link to="/image" className="hover:text-teal-200">Image</Link>
                        <Link to="/file" className="hover:text-teal-200">File</Link>
                        <Link to="/video" className="hover:text-teal-200">Video</Link>
                        <Link to="/live" className="hover:text-teal-200">
                            Live Clipboard
                        </Link>
                        {/* <Link to="/retrieve" className="hover:text-teal-200">Retrieve</Link> */}
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default NavBar