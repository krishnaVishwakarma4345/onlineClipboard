import {Link} from "react-router-dom";
const Home = () => {
  return (
        <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
                <section className="relative overflow-hidden rounded-3xl bg-cyan-400 px-6 py-12 text-slate-950 shadow-2xl shadow-cyan-950/30 sm:px-12 sm:py-16">
                    <div className="relative z-10 max-w-2xl">
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-slate-700">
                            Online Clipboard
                        </p>
                        <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
                            Welcome to your faster way to share.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-800 sm:text-xl">
                            Move content between devices and people with one simple code. No account, no fuss,
                            just a clipboard that travels with you.
                        </p>
                    </div>
                    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-32 border-cyan-300/70 sm:h-96 sm:w-96" />
                    <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full border-24 border-slate-950/10" />
                </section>

                <section className="py-16" aria-labelledby="categories-heading">
                    <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">What can you share?</p>
                            <h2 id="categories-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                                One place for every kind of content.
                            </h2>
                        </div>
                        <p className="max-w-xs text-sm leading-6 text-slate-400">Choose a category and start sharing in seconds.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-2xl border border-slate-800 bg-slate-900 transition-colors hover:border-cyan-400" >
                            <Link to="/text" className="block h-full p-6">
                                <span className="text-3xl font-black text-cyan-400">01</span>
                                <h3 className="mt-8 text-xl font-bold">Text</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Send messages, notes, and code snippets with a simple code.</p>
                            </Link>
                        </div>
                        <div className="rounded-2xl border border-slate-800 bg-slate-900 transition-colors hover:border-cyan-400">
                            <Link to="/image" className="block h-full p-6">
                                <span className="text-3xl font-black text-cyan-400">02</span>
                                <h3 className="mt-8 text-xl font-bold">Image</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Share screenshots, photos, and visual references quickly.</p>
                            </Link>
                        </div>
                        <div className="rounded-2xl border border-slate-800 bg-slate-900 transition-colors hover:border-cyan-400">
                            <Link to="/text" className="block h-full p-6">
                                <span className="text-3xl font-black text-cyan-400">03</span>
                                <h3 className="mt-8 text-xl font-bold">File</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Send documents and useful files without extra steps.</p>
                            </Link>
                        </div>
                        <div className="rounded-2xl border border-slate-800 bg-slate-900 transition-colors hover:border-cyan-400">
                            <Link to="/text" className="block h-full p-6">
                                <span className="text-3xl font-black text-cyan-400">04</span>
                                <h3 className="mt-8 text-xl font-bold">Video</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Keep larger media ready to retrieve when you need it.</p>
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="border-t border-slate-800 py-16" aria-labelledby="features-heading">
                    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">Built for momentum</p>
                            <h2 id="features-heading" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                                Simple tools. Less friction.
                            </h2>
                        </div>
                        <div className="grid gap-8 sm:grid-cols-2">
                            <div>
                                <h3 className="text-lg font-bold">Share with a code</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Every upload gets a unique code that is easy to pass along.</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">Retrieve anywhere</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Open your content from another device whenever you need it.</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">Quick and focused</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">A clean workflow keeps your content moving without distractions.</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">Made to be shared</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-400">Use a generated QR code or short code to hand content off instantly.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
  )
}

export default Home