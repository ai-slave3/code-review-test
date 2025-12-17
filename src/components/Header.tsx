'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">🦍</span>
            <span className="text-xl font-bold">킹콩</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-400 transition-colors">
              홈
            </Link>
            <Link href="/nodejs" className="hover:text-green-400 transition-colors">
              Node.js
            </Link>
            <Link href="/electron" className="hover:text-cyan-400 transition-colors">
              Electron
            </Link>
            <Link href="/tutorials" className="hover:text-amber-400 transition-colors">
              튜토리얼
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-slate-700">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="hover:text-blue-400 transition-colors">
                홈
              </Link>
              <Link href="/nodejs" className="hover:text-green-400 transition-colors">
                Node.js
              </Link>
              <Link href="/electron" className="hover:text-cyan-400 transition-colors">
                Electron
              </Link>
              <Link href="/tutorials" className="hover:text-amber-400 transition-colors">
                튜토리얼
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
