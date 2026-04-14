import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>BrendaCakes - Handcrafted Celebration Cakes</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <img src="/assets/logos/brendacakes-logo.svg" alt="BrendaCakes" className="h-12" />
              </div>
              <div className="hidden md:flex space-x-8">
                <Link href="/menu" className="text-plum-dark hover:text-candy-pink transition">Menu</Link>
                <Link href="/gallery" className="text-plum-dark hover:text-candy-pink transition">Gallery</Link>
                <Link href="/promotions" className="text-plum-dark hover:text-candy-pink transition">Promotions</Link>
                <Link href="/order" className="text-plum-dark hover:text-candy-pink transition">Order</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="container mx-auto px-6 pt-32 pb-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8 animate-bounce-slow">
              <img 
                src="/assets/logos/brendacakes_proper_chef_unicorn_logo.svg" 
                alt="BrendaCakes Unicorn Chef" 
                className="w-48 mx-auto drop-shadow-2xl"
              />
            </div>
            
            <h1 className="font-playfair text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-candy-pink via-lavender to-sky-blue bg-clip-text text-transparent">
              Magic in Every Bite
            </h1>
            
            <p className="font-playfair italic text-2xl text-deep-gold mb-8">
              Handcrafted with love for every celebration
            </p>

            <div className="inline-block bg-gradient-to-r from-candy-pink to-lavender text-white text-sm font-bold tracking-widest uppercase px-8 py-3 rounded-full mb-12 shadow-lg">
              Made from Scratch
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                <div className="text-4xl mb-4">🎂</div>
                <h3 className="font-playfair text-xl font-bold mb-2">Custom Cakes</h3>
                <p className="text-gray-600">Personalized designs for birthdays, weddings, and special moments</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                <div className="text-4xl mb-4">🥖</div>
                <h3 className="font-playfair text-xl font-bold mb-2">Artisan Granola</h3>
                <p className="text-gray-600">Small-batch, wholesome granola blends</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="font-playfair text-xl font-bold mb-2">Your Story</h3>
                <p className="text-gray-600">Every cake tells your unique celebration story</p>
              </div>
            </div>

            <div className="mt-16">
              <Link 
                href="/menu" 
                className="inline-block bg-gradient-to-r from-candy-pink to-lavender text-white font-bold text-lg px-12 py-4 rounded-full shadow-xl hover:opacity-90 transition transform hover:scale-105"
              >
                Explore Our Menu
              </Link>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-plum-dark text-white py-12 mt-20">
          <div className="container mx-auto px-6 text-center">
            <p className="font-playfair italic text-xl mb-4">Every moment is worth celebrating</p>
            <p className="text-sm opacity-75">© 2026 BrendaCakes. Handcrafted with 💜</p>
          </div>
        </footer>
      </div>
    </>
  );
}
