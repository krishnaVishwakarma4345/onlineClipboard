import React from 'react'
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-[#24514d] bg-[#061a1a] text-[#9cc9c1]">
        <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
                <div className="max-w-sm">
                    <Link to="/" className="text-xl font-black tracking-tight text-teal-300">
                        Universal Clipboard
                    </Link>
                    <p className="mt-4 text-sm leading-6 text-[#9cc9c1]">
                        Move text, files, images, and videos between your devices with a simple, reliable clipboard.
                    </p>
                    <Link
                        to="/live"
                        className="mt-5 inline-flex rounded-md border border-teal-300/40 px-4 py-2 text-sm font-semibold text-teal-200 transition hover:border-teal-200 hover:bg-teal-300/10 hover:text-amber-200"
                    >
                        Open Live Clipboard
                    </Link>
                </div>

                <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-[#d1fae5]">Clipboard</h2>
                    <nav className="mt-4 flex flex-col items-start gap-3 text-sm">
                        <Link to="/text" className="transition hover:text-teal-200">Text</Link>
                        <Link to="/image" className="transition hover:text-teal-200">Image</Link>
                        <Link to="/file" className="transition hover:text-teal-200">File</Link>
                        <Link to="/video" className="transition hover:text-teal-200">Video</Link>
                    </nav>
                </div>

                <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-[#d1fae5]">Contact</h2>
                    <div className="mt-4 space-y-3 text-sm">
                        <p className="wrap-break-word">info@universalclipboard.com</p>
                        <p>123-456-7890</p>
                        <p className="leading-6 text-[#6f9f97]">Built for quick, private sharing across devices.</p>
                    </div>
                </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-[#24514d] pt-5 text-xs text-[#6f9f97] sm:flex-row sm:items-center sm:justify-between">
                <p>&copy; 2026 Universal Clipboard. All rights reserved.</p>
                <p>Simple sharing, wherever you work.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer