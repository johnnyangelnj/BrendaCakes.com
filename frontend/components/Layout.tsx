import Link from 'next/link';
import { ReactNode, useState } from 'react';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: ReactNode;
  showLeftNav?: boolean;
  showRightNav?: boolean;
  leftNavContent?: ReactNode;
  rightNavContent?: ReactNode;
}

export default function Layout({ 
  children, 
  showLeftNav = false, 
  showRightNav = false,
  leftNavContent,
  rightNavContent 
}: LayoutProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0); // TODO: Connect to cart state
  const [isAuthenticated, setIsAuthenticated] = useState(false); // TODO: Connect to auth state

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <img 
                src="/assets/logos/brendacakes_proper_chef_unicorn_logo.svg" 
                alt="BrendaCakes" 
                className="h-14 w-auto"
              />
              <span className="font-playfair text-2xl font-bold bg-gradient-to-r from-candy-pink to-lavender bg-clip-text text-transparent hidden sm:block">
                BrendaCakes
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link 
                href="/menu" 
                className={`text-gray-700 hover:text-candy-pink transition font-medium ${router.pathname === '/menu' ? 'text-candy-pink font-bold' : ''}`}
              >
                Menu
              </Link>
              <Link 
                href="/gallery" 
                className={`text-gray-700 hover:text-candy-pink transition font-medium ${router.pathname === '/gallery' ? 'text-candy-pink font-bold' : ''}`}
              >
                Gallery
              </Link>
              <Link 
                href="/promotions" 
                className={`text-gray-700 hover:text-candy-pink transition font-medium ${router.pathname === '/promotions' ? 'text-candy-pink font-bold' : ''}`}
              >
                Promotions
              </Link>
              <Link 
                href="/about" 
                className={`text-gray-700 hover:text-candy-pink transition font-medium ${router.pathname === '/about' ? 'text-candy-pink font-bold' : ''}`}
              >
                About
              </Link>
            </nav>

            {/* Right Section: Cart & Auth */}
            <div className="flex items-center space-x-4">
              {/* Shopping Cart */}
              <Link href="/cart" className="relative">
                <button className="p-2 rounded-full hover:bg-pink-100 transition">
                  <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-candy-pink text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              </Link>

              {/* Auth Buttons */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <Link href="/account">
                    <button className="p-2 rounded-full hover:bg-pink-100 transition">
                      <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-2">
                  <Link href="/login">
                    <button className="px-4 py-2 text-gray-700 hover:text-candy-pink transition font-medium">
                      Login
                    </button>
                  </Link>
                  <Link href="/signup">
                    <button className="px-6 py-2 bg-gradient-to-r from-candy-pink to-lavender text-white rounded-full font-bold hover:opacity-90 transition shadow-md">
                      Sign Up
                    </button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4">
              <nav className="flex flex-col space-y-3">
                <Link href="/menu" className="text-gray-700 hover:text-candy-pink transition font-medium">
                  Menu
                </Link>
                <Link href="/gallery" className="text-gray-700 hover:text-candy-pink transition font-medium">
                  Gallery
                </Link>
                <Link href="/promotions" className="text-gray-700 hover:text-candy-pink transition font-medium">
                  Promotions
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-candy-pink transition font-medium">
                  About
                </Link>
                <hr className="my-2" />
                {!isAuthenticated && (
                  <>
                    <Link href="/login" className="text-gray-700 hover:text-candy-pink transition font-medium">
                      Login
                    </Link>
                    <Link href="/signup" className="text-candy-pink font-bold">
                      Sign Up
                    </Link>
                  </>
                )}
                {isAuthenticated && (
                  <Link href="/account" className="text-gray-700 hover:text-candy-pink transition font-medium">
                    My Account
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area with Optional Side Navigation */}
      <div className="pt-24 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="flex gap-6">
            {/* Left Navigation */}
            {showLeftNav && leftNavContent && (
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-28 bg-white rounded-lg shadow-md p-6">
                  {leftNavContent}
                </div>
              </aside>
            )}

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              {children}
            </main>

            {/* Right Navigation */}
            {showRightNav && rightNavContent && (
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-28 bg-white rounded-lg shadow-md p-6">
                  {rightNavContent}
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white py-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1">
              <img 
                src="/assets/logos/brendacakes_proper_chef_unicorn_logo.svg" 
                alt="BrendaCakes" 
                className="h-16 w-auto mb-4 brightness-0 invert"
              />
              <p className="font-playfair italic text-lg mb-2">Magic in every bite</p>
              <p className="text-sm text-pink-200">Handcrafted celebration cakes & artisan granola</p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Shop</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/menu" className="hover:text-pink-300 transition">Menu</Link></li>
                <li><Link href="/gallery" className="hover:text-pink-300 transition">Gallery</Link></li>
                <li><Link href="/promotions" className="hover:text-pink-300 transition">Promotions</Link></li>
                <li><Link href="/cart" className="hover:text-pink-300 transition">Shopping Cart</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-pink-300 transition">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-pink-300 transition">Contact</Link></li>
                <li><Link href="/faq" className="hover:text-pink-300 transition">FAQ</Link></li>
                <li><Link href="/terms" className="hover:text-pink-300 transition">Terms of Service</Link></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Connect</h3>
              <div className="flex space-x-4 mb-4">
                <a href="#" className="hover:text-pink-300 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="hover:text-pink-300 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="hover:text-pink-300 transition">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
              </div>
              <p className="text-sm text-pink-200">hello@brendacakes.com</p>
              <p className="text-sm text-pink-200">(555) 123-4567</p>
            </div>
          </div>

          <div className="border-t border-pink-800 mt-8 pt-8 text-center">
            <p className="font-playfair italic text-xl mb-2">Every moment is worth celebrating</p>
            <p className="text-sm text-pink-200">© 2026 BrendaCakes. All rights reserved. Handcrafted with 💜</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
