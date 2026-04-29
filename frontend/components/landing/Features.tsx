import React from 'react'
import { Activity, Users, Video, Shield } from 'lucide-react'

const ITEMS: { title: string; description: string; Icon: any }[] = [
    {
        title: 'AI-Powered Analysis',
        description: 'Computer vision and ML extract objective metrics like speed, balance and coordination.',
        Icon: Activity,
    },
    {
        title: 'Coach Dashboard',
        description: 'Manage players, review uploads and give actionable feedback from a centralized panel.',
        Icon: Users,
    },
    {
        title: 'Secure Video Storage',
        description: 'Serve videos securely with role-based access and token-protected endpoints.',
        Icon: Video,
    },
    {
        title: 'Enterprise Ready',
        description: 'Scalable architecture with JWT auth, persistent DB storage and modular services.',
        Icon: Shield,
    },
]

export default function Features() {
    return (
        <section id="features" className="bg-gradient-to-b from-gray-950 via-gray-900 to-black py-24">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <h2 className="text-4xl font-bold text-white text-center mb-12">Features</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {ITEMS.map((it) => (
                        <article key={it.title} className="relative">
                            <div className="absolute inset-0 rounded-2xl bg-blue-500/5 blur-xl pointer-events-none -z-10" />

                            <div className="bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20">
                                <div className="flex flex-col">
                                    <div className="bg-gray-800 p-3 rounded-lg mb-4 inline-flex items-center justify-center text-blue-500">
                                        <it.Icon size={20} className="" />
                                    </div>

                                    <h3 className="text-lg font-semibold text-white mb-2">{it.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{it.description}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
