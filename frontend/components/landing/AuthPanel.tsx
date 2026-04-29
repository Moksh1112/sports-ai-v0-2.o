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
            <div className="p-6 rounded-lg border border-gray-800/60 bg-[#0d1117] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-white">Welcome back{user?.username ? `, ${user.username}` : ''}!</h3>
                    <p className="text-sm text-gray-400">Continue to your dashboard to manage videos and analysis.</p>
                </div>
                <div className="flex gap-3">
                    <Button onClick={() => router.push(target)} className="bg-emerald-600">Go to Dashboard</Button>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 rounded-lg border border-gray-800/60 bg-[#0d1117] text-center">
            <h3 className="text-lg font-semibold mb-2 text-white">Join Football Analysis</h3>
            <p className="text-sm text-gray-400 mb-4">Create an account to upload videos, get AI analysis and track player performance.</p>
            <div className="flex items-center justify-center gap-3">
                <Link href="/login">
                    <Button variant="outline" className="border-gray-700 text-gray-200">Sign In</Button>
                </Link>
                <Link href="/register">
                    <Button className="bg-emerald-600">Sign Up</Button>
                </Link>
            </div>
        </div>
    )
}
