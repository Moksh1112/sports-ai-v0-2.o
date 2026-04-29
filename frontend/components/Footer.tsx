import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-gray-950 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div>
                        <h4 className="text-white font-semibold mb-3">Football AI Analysis</h4>
                        <p className="text-gray-400 text-sm max-w-sm">Analyze performance using AI-powered insights — clear metrics for coaches and players.</p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-3">Navigate</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-400 text-sm hover:text-white transition">Home</Link>
                            </li>
                            <li>
                                <Link href="/#features" className="text-gray-400 text-sm hover:text-white transition">Features</Link>
                            </li>
                            <li>
                                <Link href="/#how-it-works" className="text-gray-400 text-sm hover:text-white transition">How It Works</Link>
                            </li>
                            <li>
                                <Link href="/dashboard" className="text-gray-400 text-sm hover:text-white transition">Dashboard</Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-3">Contact</h4>
                        <p className="text-gray-400 text-sm mb-4">questions@football-ai.example</p>

                        <div className="flex items-center gap-4">
                            <Link href="https://github.com/" className="text-gray-400 hover:text-white transition" aria-label="GitHub">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.9 3.18 9.06 7.59 10.52.56.1.76-.24.76-.53 0-.26-.01-1.12-.02-2.03-3.09.67-3.74-1.49-3.74-1.49-.5-1.29-1.22-1.63-1.22-1.63-.99-.68.08-.67.08-.67 1.09.08 1.66 1.12 1.66 1.12.97 1.66 2.55 1.18 3.17.9.1-.7.38-1.18.69-1.45-2.47-.28-5.06-1.24-5.06-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.4.11-2.92 0 0 .94-.3 3.08 1.15.89-.25 1.85-.37 2.8-.37.95 0 1.91.12 2.8.37 2.14-1.45 3.08-1.15 3.08-1.15.61 1.52.23 2.64.11 2.92.71.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.08 5.51.39.33.74.98.74 1.98 0 1.43-.01 2.58-.01 2.93 0 .29.2.64.77.53C19.07 20.81 22.25 16.65 22.25 11.75 22.25 5.48 17.27.5 11 .5z" fill="currentColor" />
                                </svg>
                            </Link>

                            <Link href="https://www.linkedin.com/" className="text-gray-400 hover:text-white transition" aria-label="LinkedIn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v14H0V8zm7 0h4.79v2.05h.07c.67-1.27 2.3-2.6 4.73-2.6C22.03 7.45 24 9.99 24 14.18V22h-5v-6.02c0-1.43-.03-3.27-1.99-3.27-1.99 0-2.29 1.55-2.29 3.15V22H7V8z" fill="currentColor" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-10 pt-6">
                    <p className="text-gray-500 text-sm text-center">© 2026 Football AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
