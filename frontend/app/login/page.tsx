"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'


export default function LoginPage() {
  const router = useRouter()
  const { login, isAuthenticated, isCoach } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if already authenticated
  if (isAuthenticated) {
    if (isCoach) {
      router.push('/coach/dashboard')
    } else {
      router.push('/dashboard')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
      // Role-based redirect happens via the auth context
      // We check the stored user after login
      const storedUser = localStorage.getItem('auth_user')
      if (storedUser) {
        const parsed = JSON.parse(storedUser)
        if (parsed.role === 'coach') {
          router.push('/coach/dashboard')
        } else {
          router.push('/dashboard')
        }
      } else {
        router.push('/dashboard')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-black p-4">
      <Card className="w-full max-w-md border border-gray-800 bg-gray-900/60 backdrop-blur-lg">
        <div className="p-8 relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">Football Analysis</h1>
          <p className="text-gray-300 mb-8">Sign in to your account</p>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive font-medium mb-2">{error}</p>
              {error.includes('Backend server is not running') && (
                <p className="text-xs text-destructive/80 mt-2">
                  To start the Flask API, run in your terminal: <code className="bg-destructive/20 px-2 py-1 rounded">uv run run.py</code>
                </p>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Email
              </label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="w-full text-white placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                className="w-full text-white placeholder-gray-400"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-300">
            Don't have an account?{' '}
            <Link
              href="/register"
              className="font-medium text-blue-400 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </Card>
    </div>
  )
}
