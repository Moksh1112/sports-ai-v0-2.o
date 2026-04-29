"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import SplitText from '@/components/SplitText'
import dynamic from 'next/dynamic'

// Load Antigravity client-side only to avoid SSR issues with three.js
// Cast to `any` to avoid TypeScript/JSX intrinsic element typing errors from the three/fiber internals
const Antigravity = dynamic(() => import('@/components/Antigravity'), { ssr: false }) as any

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-[#0b0f17] text-white">
            {/* Background canvas */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <Antigravity count={180} autoAnimate={true} rotationSpeed={0.02} particleSize={1.2} color="#5227FF" />
            </div>

            {/* Content container */}
            <div id="hero" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 flex items-center justify-center min-h-[85vh]">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <SplitText
                        text="Analyze Football Performance with AI"
                        className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 md:mb-8 leading-tight md:leading-[1.1] break-words tracking-tight text-center max-w-4xl mx-auto"
                        splitType="words,chars"
                        delay={40}
                        duration={1}
                        ease="power3.out"
                    />
                    <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Upload videos of drills and receive AI-powered metrics for speed, balance, agility and coordination. Built for coaches and players.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link href="/register">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 text-lg">Get Started Free</Button>
                        </Link>
                        <Link href="/login">
                            <Button size="lg" variant="outline" className="border-border px-5 py-3 text-lg">Sign In</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
