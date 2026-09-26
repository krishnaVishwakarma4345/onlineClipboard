import React from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <div>
        <nav className="border-b border-slate-800 bg-slate-950 p-4 text-slate-100">
            <div className="container mx-auto">
                <div className="flex items-center justify-center space-x-16">
                    <div className="text-xl font-bold text-cyan-400">Universal Clipboard</div>
                    <div className="flex space-x-4">
                        <Link to="/" className="hover:text-cyan-400">Home</Link>
                        <Link to="/text" className="hover:text-cyan-400">Text</Link>
                        <Link to="/image" className="hover:text-cyan-400">Image</Link>
                        <Link to="/file" className="hover:text-cyan-400">File</Link>
                        <Link to="/video" className="hover:text-cyan-400">Video</Link>
                        <Link to="/live" className="hover:text-cyan-400">
                            Live Clipboard
                        </Link>
                        {/* <Link to="/retrieve" className="hover:text-cyan-400">Retrieve</Link> */}
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default NavBar