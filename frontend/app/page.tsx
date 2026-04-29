import Hero from '@/components/landing/Hero'
import Features from '@/components/landing/Features'
import HowItWorks from '@/components/landing/HowItWorks'
import { Header } from '@/components/header'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0f17] text-white">
      <Header />

      <Hero />
      <Features />
      <HowItWorks />

      <footer className="border-t border-gray-800/60 bg-[#0b0f17] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; 2024 Football Analysis. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
