'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import {
  BuildingOfficeIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  ChevronDownIcon,
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isCompanyOpen, setIsCompanyOpen] = useState(false)
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  // Close all menus when pathname changes
  useEffect(() => {
    if (pathname && isOpen) {
      setIsCompanyOpen(false)
      setIsHelpOpen(false)
      onClose()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // Close submenus when main menu closes
  useEffect(() => {
    if (!isOpen) {
      setIsCompanyOpen(false)
      setIsHelpOpen(false)
    }
  }, [isOpen])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const isActive = (path: string) => pathname === path
  const isCompanyActive = pathname?.startsWith('/about') || pathname?.startsWith('/careers') || pathname?.startsWith('/blog')
  const isHelpActive = pathname?.startsWith('/faq') || pathname?.startsWith('/security') || pathname?.startsWith('/scam-awareness')

  const handleLinkClick = (href: string) => {
    router.push(href)
    // Menu will close via useEffect when pathname changes
  }

  if (!isOpen) return null

  return (
    <div 
      className="lg:hidden fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm"
      onClick={(e) => {
        // Close menu if clicking on the backdrop (not on menu content)
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      {/* Header with close button */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-800" onClick={(e) => e.stopPropagation()}>
        <div className="text-white font-semibold text-lg">Menu</div>
        <button
          onClick={onClose}
          className="text-white p-2 hover:bg-gray-800 rounded-lg transition-colors"
          aria-label="Close menu"
          type="button"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Menu Content */}
      <div className="overflow-y-auto h-[calc(100vh-73px)]" onClick={(e) => e.stopPropagation()}>
        <nav className="px-4 sm:px-6 py-4 space-y-1">
          {/* Features */}
          <Link
            href="/features"
            onClick={onClose}
            className={`block px-4 py-3 rounded-lg transition-colors ${
              isActive('/features')
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            Features
          </Link>

          {/* Company Menu */}
          <div>
            <button
              onClick={() => setIsCompanyOpen(!isCompanyOpen)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                isCompanyActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span>Company</span>
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform duration-200 ${
                  isCompanyOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isCompanyOpen && (
              <div className="mt-1 ml-4 space-y-1 border-l-2 border-gray-700 pl-4">
                <button
                  onClick={() => handleLinkClick('/about')}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive('/about')
                      ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-600'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <BuildingOfficeIcon className="w-5 h-5" />
                  <span>About</span>
                </button>
                <button
                  onClick={() => handleLinkClick('/careers')}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive('/careers')
                      ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-600'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <BriefcaseIcon className="w-5 h-5" />
                  <span>Careers</span>
                </button>
                <button
                  onClick={() => handleLinkClick('/blog')}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive('/blog')
                      ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-600'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <DocumentTextIcon className="w-5 h-5" />
                  <span>Blog</span>
                </button>
              </div>
            )}
          </div>

          {/* Help Menu */}
          <div>
            <button
              onClick={() => setIsHelpOpen(!isHelpOpen)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                isHelpActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span>Help</span>
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform duration-200 ${
                  isHelpOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isHelpOpen && (
              <div className="mt-1 ml-4 space-y-1 border-l-2 border-gray-700 pl-4">
                <button
                  onClick={() => handleLinkClick('/faq')}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive('/faq')
                      ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-600'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <QuestionMarkCircleIcon className="w-5 h-5" />
                  <span>FAQs</span>
                </button>
                <button
                  onClick={() => handleLinkClick('/security')}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive('/security')
                      ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-600'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <ShieldCheckIcon className="w-5 h-5" />
                  <span>Security</span>
                </button>
                <button
                  onClick={() => handleLinkClick('/scam-awareness')}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive('/scam-awareness')
                      ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-600'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <ExclamationTriangleIcon className="w-5 h-5" />
                  <span>Scam Awareness</span>
                </button>
              </div>
            )}
          </div>

          {/* Contact Us */}
          <Link
            href="/contact"
            onClick={onClose}
            className={`block px-4 py-3 rounded-lg transition-colors ${
              isActive('/contact')
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            Contact Us
          </Link>

          {/* Download Button */}
          <Link
            href="#download"
            onClick={onClose}
            className="block mt-4 px-4 py-3 bg-blue-600 text-white text-center rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Download Now
          </Link>
        </nav>
      </div>
    </div>
  )
}

