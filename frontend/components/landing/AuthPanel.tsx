"use client"

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'

export default function AuthPanel() {
    const { isAuthenticated, isCoach, user } = useAuth()
    const router = useRouter()

    if (isAuthenticated) {
        const target = isCoach ? '/coach/dashboard' : '/dashboard'
        return (
            <div className="p-6 rounded-lg border border-border bg-card flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold">Welcome back{user?.username ? `, ${user.username}` : ''}!</h3>
                    <p className="text-sm text-muted-foreground">Continue to your dashboard to manage videos and analysis.</p>
                </div>
                <div className="flex gap-3">
                    <Button onClick={() => router.push(target)} className="bg-primary">Go to Dashboard</Button>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 rounded-lg border border-border bg-card text-center">
            <h3 className="text-lg font-semibold mb-2">Join Football Analysis</h3>
            <p className="text-sm text-muted-foreground mb-4">Create an account to upload videos, get AI analysis and track player performance.</p>
            <div className="flex items-center justify-center gap-3">
                <Link href="/login">
                    <Button variant="outline">Sign In</Button>
                </Link>
                <Link href="/register">
                    <Button className="bg-primary">Sign Up</Button>
                </Link>
            </div>
        </div>
    )
}
