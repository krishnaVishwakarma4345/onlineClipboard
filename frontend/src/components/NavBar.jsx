import React from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <div>
        <nav className="sticky top-0 z-20 border-b border-[#24514d] bg-[#061a1a]/95 px-4 py-3 text-[#ecfdf5] shadow-lg shadow-[#061a1a]/20 backdrop-blur sm:px-6">
            <div className="container mx-auto">
                <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
                    <div className="whitespace-nowrap text-xl font-black tracking-tight text-teal-300">Universal Clipboard</div>
                    <div className="flex flex-wrap justify-center gap-1 rounded-lg border border-[#24514d] bg-[#102b2b]/70 p-1">
                        <Link to="/" className="rounded-md px-3 py-2 text-sm font-medium transition hover:bg-[#24514d] hover:text-teal-200">Home</Link>
                        <Link to="/text" className="rounded-md px-3 py-2 text-sm font-medium transition hover:bg-[#24514d] hover:text-teal-200">Text</Link>
                        <Link to="/image" className="rounded-md px-3 py-2 text-sm font-medium transition hover:bg-[#24514d] hover:text-teal-200">Image</Link>
                        <Link to="/file" className="rounded-md px-3 py-2 text-sm font-medium transition hover:bg-[#24514d] hover:text-teal-200">File</Link>
                        <Link to="/video" className="rounded-md px-3 py-2 text-sm font-medium transition hover:bg-[#24514d] hover:text-teal-200">Video</Link>
                        <Link to="/live" className="rounded-md px-3 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/15 hover:text-amber-100">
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