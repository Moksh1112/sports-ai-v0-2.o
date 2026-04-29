import Hero from '@/components/landing/Hero'
import AuthPanel from '@/components/landing/AuthPanel'
import PSInfo from '@/components/landing/PSInfo'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">FA</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Football Analysis</h1>
          </div>
          <nav className="flex gap-4">
            <Link href="/login">
              <button className="px-3 py-2 rounded-md border border-border text-sm">Sign In</button>
            </Link>
            <Link href="/register">
              <button className="px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm">Sign Up</button>
            </Link>
          </nav>
        </div>
      </header>

      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <AuthPanel />
      </div>

      <section className="bg-card border-y border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-foreground mb-6 text-center">Features</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'AI-Powered Analysis',
                description: 'Advanced computer vision and ML analysis for objective metrics.',
              },
              {
                title: 'Coach Dashboard',
                description: 'Review players, videos and submit feedback with role access control.',
              },
              {
                title: 'Secure & Scalable',
                description: 'JWT-based auth, MongoDB persistence, and modular architecture.',
              },
            ].map((f, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-background">
                <h4 className="text-lg font-semibold text-foreground mb-2">{f.title}</h4>
                <p className="text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PSInfo />

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2024 Football Analysis. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
