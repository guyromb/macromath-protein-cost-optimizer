export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">MacroMath: Protein Cost Optimizer</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop spending $200+/month on protein supplements without knowing </h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Frugal fitness enthusiasts, meal-preppers, and bodybuilders aged 18-35 who track macros but hate supplement costs who maximize muscle gain while minimizing food budget</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Frugal fitness enthusiasts, meal-preppers, and bodybuilders aged 18-35 who track macros but hate supplement costs</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Spending $200+/month on protein supplements without knowing if cooking is cheaper</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Ingredient cost database with local price override and zip-code based grocery store price scraping</h3><p className="text-slate-400 text-sm">Streamline your workflow with ingredient cost database with local price override and zip-code based grocery store price scraping.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Protein-per-dollar calculator comparing homemade recipes against pre-loaded commercial products (Quest, Premier, Kirkland, etc.)</h3><p className="text-slate-400 text-sm">Streamline your workflow with protein-per-dollar calculator comparing homemade recipes against pre-loaded commercial products (quest, premier, kirkland, etc.).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Frugal recipe database filterable by cost-per-gram protein ($0.02-0.08 ranges) and prep time</h3><p className="text-slate-400 text-sm">Streamline your workflow with frugal recipe database filterable by cost-per-gram protein ($0.02-0.08 ranges) and prep time.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">MacroMath: Protein Cost Optimizer</h2><p className="text-slate-300 mb-6">Recipe calculator that compares homemade high-protein meals against commercial alternatives (bars, shakes, kits) to find</p></div></section>
    </main>
  );
}
