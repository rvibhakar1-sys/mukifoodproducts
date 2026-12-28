'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { useCart } from '@/context/CartContext'

export default function CustomerHeader() {
  const { lang, setLang, t } = useLanguage()
  const { itemCount } = useCart()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [customer, setCustomer] = useState<{ name?: string; phone?: string } | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = localStorage.getItem('mukifood_customer')
      if (stored) {
        try {
          setCustomer(JSON.parse(stored))
        } catch {}
      }
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('mukifood_customer')
    setCustomer(null)
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-50 bg-[#14110f]/95 backdrop-blur-md border-b border-[#e0822d]/25">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2">
          {/* Left Floating Pill: Brand + Navigation */}
          <div className="flex items-center gap-3 sm:gap-5 bg-white/95 text-stone-900 px-3.5 py-2 rounded-full shadow-md">
            <Link href="/" className="flex items-center gap-2 pr-2 sm:pr-3 border-r border-stone-200">
              <div className="w-8 h-8 rounded-full bg-[#e0822d] flex items-center justify-center text-stone-950 font-extrabold text-sm shadow-sm">
                M
              </div>
              <div>
                <span className="block text-sm sm:text-base font-extrabold text-stone-900 leading-none">
                  MUKIFOOD
                </span>
                <span className="block text-[9px] font-semibold tracking-wider text-[#b55a14] uppercase">
                  Nattu Sakkarai
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="/"
                className="px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#c96a18] hover:bg-amber-50 rounded-full transition-all"
              >
                {t('home')}
              </Link>
              <Link
                href="/products"
                className="px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#c96a18] hover:bg-amber-50 rounded-full transition-all"
              >
                {lang === 'en' ? 'Nattu Sakkarai' : 'நாட்டு சர்க்கரை'}
              </Link>
              <Link
                href="/track"
                className="px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#c96a18] hover:bg-amber-50 rounded-full transition-all"
              >
                {t('trackOrder')}
              </Link>
              <Link
                href="/wholesale"
                className="px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#c96a18] hover:bg-amber-50 rounded-full transition-all"
              >
                {t('wholesale')}
              </Link>
            </nav>
          </div>

          {/* Right Floating Pill: Language, Login, Cart, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/95 text-stone-900 px-2.5 sm:px-3.5 py-1.5 rounded-full shadow-md">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-950 rounded-full hover:bg-amber-200 transition-all"
              title={t('language')}
            >
              {lang === 'en' ? 'தமிழ்' : 'EN'}
            </button>

            {/* Login / Logout */}
            {customer ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <span className="text-xs text-stone-700 font-semibold truncate max-w-[90px]">
                  👋 {customer.name || customer.phone}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-2.5 py-1 text-xs font-semibold text-red-600 border border-red-200 rounded-full hover:bg-red-50 transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex px-3 py-1 text-xs font-bold text-stone-950 bg-[#e0822d] rounded-full hover:bg-[#f0933b] transition-all"
              >
                Login
              </Link>
            )}

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-900 text-amber-100 hover:bg-stone-800 transition-all"
              aria-label="Cart"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span className="text-xs font-extrabold">{itemCount}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-1.5 hover:bg-stone-100 rounded-full transition-all"
              aria-label="Toggle Menu"
            >
              <svg className="w-5 h-5 text-stone-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-3 bg-white rounded-2xl p-3 shadow-xl border border-amber-200 animate-fade-in">
            <nav className="flex flex-col gap-1">
              <Link href="/" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-semibold text-stone-800 hover:text-[#c96a18] hover:bg-amber-50 rounded-xl transition-all">
                {t('home')}
              </Link>
              <Link href="/products" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-semibold text-stone-800 hover:text-[#c96a18] hover:bg-amber-50 rounded-xl transition-all">
                {lang === 'en' ? 'Nattu Sakkarai' : 'நாட்டு சர்க்கரை'}
              </Link>
              <Link href="/track" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-semibold text-stone-800 hover:text-[#c96a18] hover:bg-amber-50 rounded-xl transition-all">
                {t('trackOrder')}
              </Link>
              <Link href="/wholesale" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-semibold text-stone-800 hover:text-[#c96a18] hover:bg-amber-50 rounded-xl transition-all">
                {t('wholesale')}
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '919876543210'}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50 rounded-xl transition-all flex items-center gap-2"
              >
                📱 WhatsApp
              </a>

              <div className="border-t border-stone-200 mt-2 pt-2">
                {customer ? (
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      handleLogout()
                    }}
                    className="w-full px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-all text-left flex items-center gap-2"
                  >
                    🚪 Logout ({customer.name || customer.phone})
                  </button>
                ) : (
                  <Link href="/login" onClick={() => setMenuOpen(false)} className="px-4 py-2.5 text-sm font-bold text-[#c96a18] hover:bg-amber-50 rounded-xl transition-all flex items-center gap-2">
                    🔑 Login
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
