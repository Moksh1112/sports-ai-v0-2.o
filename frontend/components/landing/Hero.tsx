import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Hero() {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="max-w-3xl">
                <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Analyze Football Performance with AI</h2>
                <p className="text-xl text-muted-foreground mb-8">
                    Upload videos of drills and receive AI-powered metrics for speed, balance, agility and coordination. Built for coaches and players.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/register">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started Free</Button>
                    </Link>
                    <Link href="/login">
                        <Button size="lg" variant="outline" className="border-border">Sign In</Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
