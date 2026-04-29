'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import PillNav from '@/components/PillNav'

export function Header() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const navItems = [
    { href: '/#hero', label: 'Home' },
    { href: '/#features', label: 'Features' },
    { href: '/#how-it-works', label: 'How It Works' }
  ]

  const pathname = usePathname()
  const showBorder = pathname !== '/'

  return (
    <header className={`${showBorder ? 'border-b border-border' : ''} bg-card`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center">
        <div className="w-1/4" />

        <div className="flex-1 flex justify-center">
          <PillNav
            logo="/logo.png"
            logoAlt="Football Analysis"
            items={navItems}
            baseColor="#0b0f17"
            pillColor="#ffffff"
            pillTextColor="#ffffff"
            activeHref={typeof window !== 'undefined' ? window.location.pathname + window.location.hash : '/'}
          />
        </div>

        <div className="w-1/4 flex items-center justify-end gap-4">
          {user && (
            <>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-foreground">{user.username}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-border"
              >
                Sign Out
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
