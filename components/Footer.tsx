export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816] py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold">
            S
          </div>
          <span className="text-lg font-bold text-white tracking-tight">SNIB</span>
        </div>
        
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Space Innovation Platform. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">Privacy Policy</a>
          <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
