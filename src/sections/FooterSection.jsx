export default function FooterSection() {
  return (
    <footer className="relative z-10 py-12 bg-gradient-to-t from-[#0a0a23] to-transparent flex flex-col items-center border-t border-cardBorder">
      <div className="flex flex-col md:flex-row gap-8 justify-between items-center w-full max-w-5xl px-4">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-2xl font-futuristic font-bold text-neonPurple mb-2">Quantum Trading</span>
          <span className="text-neonCyan text-sm">© {new Date().getFullYear()} All rights reserved.</span>
        </div>
        <nav className="flex gap-6 text-neonCyan text-lg">
          <a href="#" className="hover:text-neonPurple transition">Home</a>
          <a href="#" className="hover:text-neonPurple transition">Features</a>
          <a href="#" className="hover:text-neonPurple transition">Analytics</a>
          <a href="#" className="hover:text-neonPurple transition">How It Works</a>
        </nav>
        <form className="flex gap-2 items-center">
          <input
            type="email"
            placeholder="Newsletter Email"
            className="px-4 py-2 rounded-lg bg-glass border border-cardBorder text-white placeholder:text-neonCyan focus:outline-none focus:ring-2 focus:ring-neonPurple"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-neonPurple to-neonBlue text-white font-bold shadow-neon hover:scale-105 transition-all"
          >
            Subscribe
          </button>
        </form>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-neonPurple transition" aria-label="Twitter">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M22 5.92a8.38 8.38 0 01-2.36.65A4.13 4.13 0 0021.4 4.1a8.19 8.19 0 01-2.6 1A4.1 4.1 0 0012 8.09c0 .32.04.64.1.94A11.65 11.65 0 013 4.89a4.07 4.07 0 001.27 5.47A4.07 4.07 0 012.8 9.1v.05a4.1 4.1 0 003.29 4.02c-.4.11-.82.13-1.24.05a4.1 4.1 0 003.83 2.85A8.23 8.23 0 012 19.54a11.62 11.62 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54A8.18 8.18 0 0022 5.92z" fill="#00dbff"/></svg>
          </a>
          <a href="#" className="hover:text-neonPurple transition" aria-label="Discord">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M20.317 4.369A19.791 19.791 0 0016.885 3.2a.112.112 0 00-.12.056c-.524.927-1.11 2.13-1.527 3.084a18.524 18.524 0 00-5.076 0c-.418-.954-1.003-2.157-1.527-3.084a.112.112 0 00-.12-.056A19.791 19.791 0 003.683 4.369a.105.105 0 00-.047.041C.533 9.09-.32 13.58.099 18.013a.112.112 0 00.042.078c1.784 1.304 3.51 2.104 5.206 2.635a.112.112 0 00.123-.041c.401-.547.757-1.125 1.062-1.733a.112.112 0 00-.061-.155c-.567-.214-1.11-.478-1.627-.782a.112.112 0 01-.011-.186c.109-.082.218-.167.322-.254a.112.112 0 01.117-.013c3.396 1.553 7.077 1.553 10.47 0a.112.112 0 01.118.012c.104.087.213.172.322.254a.112.112 0 01-.011.186c-.517.304-1.06.568-1.627.782a.112.112 0 00-.061.155c.305.608.661 1.186 1.062 1.733a.112.112 0 00.123.041c1.697-.531 3.423-1.331 5.206-2.635a.112.112 0 00.042-.078c.5-5.177-.838-9.637-3.636-13.603a.105.105 0 00-.047-.041zM8.02 15.331c-1.006 0-1.825-.92-1.825-2.051 0-1.13.81-2.05 1.825-2.05 1.018 0 1.832.928 1.825 2.05 0 1.13-.81 2.05-1.825 2.05zm7.96 0c-1.006 0-1.825-.92-1.825-2.051 0-1.13.81-2.05 1.825-2.05 1.018 0 1.832.928 1.825 2.05 0 1.13-.81 2.05-1.825 2.05z" fill="#a259ff"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
