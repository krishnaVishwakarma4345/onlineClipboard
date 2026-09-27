import {Link} from "react-router-dom";
const Home = () => {
  return (
        <main className="min-h-screen bg-[#061a1a] px-4 py-8 text-[#ecfdf5] sm:px-8 sm:py-10">
            <div className="mx-auto max-w-6xl">
                <section className="rounded-2xl border border-teal-200/30 bg-teal-200 px-5 py-8 text-[#061a1a] shadow-xl shadow-[#061a1a]/30 sm:px-8 sm:py-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#285e5a]">Universal Clipboard</p>
                    <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <h1 className="text-3xl font-black tracking-tight sm:text-5xl">Share anything, anywhere.</h1>
                            <p className="mt-4 max-w-xl text-base leading-7 text-[#285e5a] sm:text-lg">
                                Move text, images, files, and videos between devices with one simple code.
                            </p>
                        </div>
                        <Link
                            to="/live"
                            className="inline-flex w-fit rounded-md bg-[#061a1a] px-5 py-3 text-sm font-bold text-teal-200 transition hover:bg-[#24514d]"
                        >
                            Start Live Clipboard
                        </Link>
                    </div>
                </section>

                <section className="py-8 sm:py-10" aria-labelledby="tools-heading">
                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">Choose a tool</p>
                            <h2 id="tools-heading" className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                                Everything you need to share.
                            </h2>
                        </div>
                        <p className="text-sm text-[#9cc9c1]">Pick a format and get started.</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        <Link to="/text" className="block rounded-xl border border-[#24514d] bg-[#102b2b] p-5 transition hover:border-teal-300 hover:bg-[#24514d]">
                            <span className="text-xs font-bold uppercase tracking-wider text-teal-300">01</span>
                            <h3 className="mt-3 text-lg font-bold">Text</h3>
                            <p className="mt-1 text-sm text-[#9cc9c1]">Notes, messages, and code.</p>
                        </Link>
                        <Link to="/image" className="block rounded-xl border border-[#24514d] bg-[#102b2b] p-5 transition hover:border-teal-300 hover:bg-[#24514d]">
                            <span className="text-xs font-bold uppercase tracking-wider text-teal-300">02</span>
                            <h3 className="mt-3 text-lg font-bold">Image</h3>
                            <p className="mt-1 text-sm text-[#9cc9c1]">Photos and screenshots.</p>
                        </Link>
                        <Link to="/file" className="block rounded-xl border border-[#24514d] bg-[#102b2b] p-5 transition hover:border-teal-300 hover:bg-[#24514d]">
                            <span className="text-xs font-bold uppercase tracking-wider text-teal-300">03</span>
                            <h3 className="mt-3 text-lg font-bold">File</h3>
                            <p className="mt-1 text-sm text-[#9cc9c1]">Documents and downloads.</p>
                        </Link>
                        <Link to="/video" className="block rounded-xl border border-[#24514d] bg-[#102b2b] p-5 transition hover:border-teal-300 hover:bg-[#24514d]">
                            <span className="text-xs font-bold uppercase tracking-wider text-teal-300">04</span>
                            <h3 className="mt-3 text-lg font-bold">Video</h3>
                            <p className="mt-1 text-sm text-[#9cc9c1]">Media for every device.</p>
                        </Link>
                        <Link to="/live" className="block rounded-xl border border-amber-400/60 bg-amber-400/10 p-5 transition hover:border-amber-300 hover:bg-amber-400/20 sm:col-span-2 lg:col-span-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">05</span>
                            <h3 className="mt-3 text-lg font-bold text-amber-200">Live Clipboard</h3>
                            <p className="mt-1 text-sm text-[#b7e3d9]">Share together in real time.</p>
                        </Link>
                    </div>
                </section>

                <section className="border-t border-[#24514d] py-8 sm:py-10" aria-labelledby="how-it-works-heading">
                    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">How it works</p>
                            <h2 id="how-it-works-heading" className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                                Share in three quick steps.
                            </h2>
                            <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                                <div className="border-l-2 border-teal-300 pl-4">
                                    <p className="text-xs font-bold uppercase tracking-wider text-teal-300">01 / Choose</p>
                                    <p className="mt-1 text-sm leading-6 text-[#b7e3d9]">Pick text, image, file, video, or <Link to="/live" className="text-teal-200 hover:text-amber-200">Live Clipboard</Link>.</p>
                                </div>
                                <div className="border-l-2 border-[#35615c] pl-4">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#9cc9c1]">02 / Share</p>
                                    <p className="mt-1 text-sm leading-6 text-[#b7e3d9]">Upload your content or create a live room, then share the generated code.</p>
                                </div>
                                <div className="border-l-2 border-[#35615c] pl-4">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#9cc9c1]">03 / Access</p>
                                    <p className="mt-1 text-sm leading-6 text-[#b7e3d9]">Open the code on another device and retrieve or share your content.</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-[#24514d] bg-[#102b2b] p-5 sm:p-6">
                            <p className="text-sm font-bold uppercase tracking-wider text-[#d1fae5]">Good to know</p>
                            <div className="mt-5 space-y-5">
                                <div>
                                <p className="font-semibold text-amber-300">Uploaded content</p>
                                <p className="mt-1 text-sm leading-6 text-[#9cc9c1]">Uploaded content stays available for one hour from the time it is uploaded.</p>
                                </div>
                                <div>
                                <p className="font-semibold text-amber-300">Live Clipboard</p>
                                <p className="mt-1 text-sm leading-6 text-[#9cc9c1]">A live room keeps the latest five contents accessible for the people in that room.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
  )
}

export default Home