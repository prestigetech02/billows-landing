'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import MobileMenu from './MobileMenu'
import { 
  BuildingOfficeIcon, 
  BriefcaseIcon, 
  DocumentTextIcon,
  ChevronDownIcon,
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCompanyMenuOpen, setIsCompanyMenuOpen] = useState(false)
  const [isHelpMenuOpen, setIsHelpMenuOpen] = useState(false)

  // Check if a route is active
  const isActive = (path: string) => {
    return pathname === path
  }


  // Close company and help menus when clicking outside (desktop)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      // Check if click is outside both menu containers
      const companyContainer = target.closest('.company-menu-container')
      const helpContainer = target.closest('.help-menu-container')
      
      if (!companyContainer && isCompanyMenuOpen) {
        setIsCompanyMenuOpen(false)
      }
      if (!helpContainer && isHelpMenuOpen) {
        setIsHelpMenuOpen(false)
      }
    }

    if (isCompanyMenuOpen || isHelpMenuOpen) {
      // Use a small delay to allow click events on links to fire first
      setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside)
      }, 100)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [isCompanyMenuOpen, isHelpMenuOpen])

  // Reset submenu states when main mobile menu closes
  useEffect(() => {
    if (!isMenuOpen) {
      setIsCompanyMenuOpen(false)
      setIsHelpMenuOpen(false)
    }
  }, [isMenuOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/billows_logo_white.png"
              alt="Billows Logo"
              width={150}
              height={50}
              className="h-10 sm:h-12 w-auto"
              priority
              draggable={false}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/features" 
              className={`text-sm font-medium transition-colors pb-1 ${
                isActive('/features')
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Features
            </Link>
            
            {/* Company Menu with Mega Menu */}
            <div className="relative company-menu-container">
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsCompanyMenuOpen(!isCompanyMenuOpen)
                  setIsHelpMenuOpen(false) // Close help menu when opening company menu
                }}
                className={`text-sm font-medium flex items-center space-x-1 transition-colors pb-1 ${
                  pathname?.startsWith('/about') || pathname?.startsWith('/careers') || pathname?.startsWith('/blog')
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <span>Company</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isCompanyMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Mega Menu Dropdown */}
              {isCompanyMenuOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-[100] min-w-[600px]">
                  <div className="p-4 flex items-stretch gap-4">
                    <Link
                      href="/about"
                      onClick={() => setIsCompanyMenuOpen(false)}
                      className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group min-w-[180px]"
                    >
                      <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-3">
                        <BuildingOfficeIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-gray-900 font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                        About
                      </h3>
                      <p className="text-gray-500 text-xs">
                        Learn about our mission, vision, and values
                      </p>
                    </Link>
                    
                    <Link
                      href="/careers"
                      onClick={() => setIsCompanyMenuOpen(false)}
                      className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group min-w-[180px]"
                    >
                      <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-3">
                        <BriefcaseIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-gray-900 font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                        Careers
                      </h3>
                      <p className="text-gray-500 text-xs">
                        Join our team and build the future of finance
                      </p>
                    </Link>
                    
                    <Link
                      href="/blog"
                      onClick={() => setIsCompanyMenuOpen(false)}
                      className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group min-w-[180px]"
                    >
                      <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-3">
                        <DocumentTextIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-gray-900 font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                        Blog
                      </h3>
                      <p className="text-gray-500 text-xs">
                        Read the latest news and insights from Billows
                      </p>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            {/* Help Menu with Mega Menu */}
            <div className="relative help-menu-container">
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsHelpMenuOpen(!isHelpMenuOpen)
                  setIsCompanyMenuOpen(false) // Close company menu when opening help menu
                }}
                className={`text-sm font-medium flex items-center space-x-1 transition-colors pb-1 ${
                  pathname?.startsWith('/faq') || pathname?.startsWith('/security') || pathname?.startsWith('/scam-awareness')
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <span>Help</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isHelpMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Mega Menu Dropdown */}
              {isHelpMenuOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-[100] min-w-[600px]">
                  <div className="p-4 flex items-stretch gap-4">
                    <Link
                      href="/faq"
                      onClick={() => setIsHelpMenuOpen(false)}
                      className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group min-w-[180px]"
                    >
                      <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-3">
                        <QuestionMarkCircleIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-gray-900 font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                        FAQs
                      </h3>
                      <p className="text-gray-500 text-xs">
                        Find answers to frequently asked questions
                      </p>
                    </Link>
                    
                    <Link
                      href="/security"
                      onClick={() => setIsHelpMenuOpen(false)}
                      className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group min-w-[180px]"
                    >
                      <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-3">
                        <ShieldCheckIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-gray-900 font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                        Security
                      </h3>
                      <p className="text-gray-500 text-xs">
                        Learn about our security measures and practices
                      </p>
                    </Link>
                    
                    <Link
                      href="/scam-awareness"
                      onClick={() => setIsHelpMenuOpen(false)}
                      className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors group min-w-[180px]"
                    >
                      <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-3">
                        <ExclamationTriangleIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-gray-900 font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                        Scam Awareness
                      </h3>
                      <p className="text-gray-500 text-xs">
                        Stay safe and protect yourself from scams
                      </p>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            <Link 
              href="/contact" 
              className={`text-sm font-medium transition-colors pb-1 ${
                isActive('/contact')
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* CTA Button and Menu */}
          <div className="flex items-center space-x-4">
            <Link
              href="#download"
              className="hidden lg:flex bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Download Now
            </Link>

            {/* Hamburger Menu Button (Mobile & Tablet) */}
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setIsMenuOpen((prev) => !prev)
              }}
              className="lg:hidden text-white p-2 relative z-50"
              aria-label="Toggle menu"
              type="button"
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
        </div>

        {/* Mobile & Tablet Menu */}
        <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </nav>
    </header>
  )
}

