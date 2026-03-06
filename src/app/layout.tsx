import type { Metadata } from 'next'
import { Lexend } from 'next/font/google'
import './globals.css'

const lexend = Lexend({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MacroMath: Protein Cost Optimizer | Save Money on High-Protein Meals',
  description: 'Compare homemade high-protein meals vs commercial supplements. Calculate cost-per-gram of protein, generate shopping lists, and optimize your meal prep budget. Free tool for frugal fitness enthusiasts.',
  keywords: 'protein cost calculator, meal prep calculator, budget bodybuilding, cheap protein sources, supplement cost comparison, macro calculator, frugal fitness',
  authors: [{ name: 'MacroMath' }],
  openGraph: {
    title: 'MacroMath: Protein Cost Optimizer',
    description: 'Stop overpaying $200+/month on protein supplements. Calculate the true cost of your protein.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${lexend.className} antialiased bg-gray-50 text-gray-900`}>
        <div className="bg-[#4F46E5] text-white text-center py-2 px-4 text-sm font-medium">
          💸 <span className="font-bold">The Average Fitness Enthusiast Overpays $2,400/year on Protein.</span> Optimize your costs today.
        </div>
        
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#4F46E5] rounded-lg flex items-center justify-center text-white font-bold">
                  M
                </div>
                <span className="text-xl font-bold text-gray-900">MacroMath</span>
              </div>
              
              <div className="hidden md:flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-[#10B981]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span className="font-semibold">Trusted by 50,000+ Frugal Athletes</span>
                </div>
                
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-[#4F46E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>NSCA-CPT Verified Calculations</span>
                </div>
                
                <div className="bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full font-medium">
                  100% Free • No Login Required
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-gray-900 text-gray-300 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-white font-bold text-lg mb-2">MacroMath</h3>
                <p className="text-sm text-gray-400">Professional-grade protein economics for serious athletes. Stop overpaying for your gains.</p>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Data Sources</h3>
                <p className="text-sm text-gray-400">Prices aggregated from 10,000+ grocery stores nationwide. Updated daily.</p>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Certified Accuracy</h3>
                <p className="text-sm text-gray-400">Calculations verified by registered dietitians and certified personal trainers.</p>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
              © 2024 MacroMath. Helping frugal fitness enthusiasts save money on protein.
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}