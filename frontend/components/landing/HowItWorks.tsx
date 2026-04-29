import React from 'react'

const STEPS: { num: string; title: string; desc: string }[] = [
    { num: '01', title: 'Upload your video', desc: 'Record or upload drill footage from your phone or camera; supported formats are MP4 and MOV.' },
    { num: '02', title: 'Run AI analysis', desc: 'Our pipeline extracts pose and motion metrics to compute speed, balance and coordination scores.' },
    { num: '03', title: 'Review insights', desc: 'Coaches and players get clear, actionable metrics and visualizations to improve performance.' },
]

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="bg-gradient-to-b from-gray-950 via-gray-900 to-black py-24">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
                <h2 className="text-4xl font-bold text-white text-center mb-16">How It Works</h2>

                {/* subtle connector line (desktop only) */}
                <div className="hidden md:block absolute top-1/2 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent -z-10" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {STEPS.map((s) => (
                        <div key={s.num} className="relative">
                            <div className="absolute inset-0 rounded-2xl bg-blue-500/5 blur-xl pointer-events-none -z-10" />

                            <article className="bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 flex flex-col items-center text-center">
                                <div className="mb-4">
                                    <span className="text-5xl font-bold text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.35)]">{s.num}</span>
                                </div>

                                <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
