export default function PSInfo() {
    return (
        <section className="bg-[#0b0f17] border-t border-gray-800/60 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-300">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">For Product Stakeholders</h3>
                        <p className="text-gray-400">This platform helps coaches and players analyze performance via video. Key benefits:</p>
                        <ul className="list-disc pl-5 text-sm text-gray-400 space-y-2">
                            <li>AI-driven metrics for objective performance tracking.</li>
                            <li>Coach dashboard to review players and provide feedback.</li>
                            <li>Secure accounts, role-based access and data persistence.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Technical Notes</h4>
                        <ul className="list-disc pl-5 text-sm text-gray-400 space-y-2">
                            <li>Frontend: Next.js (App Router), TypeScript, Tailwind</li>
                            <li>Backend: Flask, MongoDB, MediaPipe/OpenCV processing</li>
                            <li>Uploads stored on server (backend/uploads). Consider cloud storage for production.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
