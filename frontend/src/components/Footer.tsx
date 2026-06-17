import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white border-t border-[#1a1a1a] py-16 px-8 md:px-16 mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
        
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <h2 className="font-cormorant text-4xl tracking-[0.2em] font-light uppercase">Felidae</h2>
          <p className="font-inter text-[#888] text-xs tracking-widest uppercase">
            A quiet soul drifting through the endless void.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-12 font-inter text-xs tracking-widest uppercase text-[#888]">
          <Link href="/adopt" className="hover:text-gold transition-colors duration-300">Adopt</Link>
          <Link href="/breeds" className="hover:text-gold transition-colors duration-300">Breeds</Link>
          <Link href="/care" className="hover:text-gold transition-colors duration-300">Care</Link>
        </div>

        {/* Social - Raw SVGs */}
        <div className="flex gap-6">
          <a href="#" className="text-white hover:text-gold transition-colors duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" className="text-white hover:text-gold transition-colors duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="22"></line><line x1="5" y1="9" x2="19" y2="9"></line><line x1="5" y1="15" x2="19" y2="15"></line></svg>
          </a>
          <a href="#" className="text-white hover:text-gold transition-colors duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#1a1a1a] flex justify-between items-center text-[10px] font-inter text-[#333] tracking-[0.2em]">
        <p>© 2024 FELIDAE. ALL RIGHTS RESERVED.</p>
        <div className="flex items-center gap-6">
          <p>CAREFULLY CRAFTED.</p>
          <Link href="/admin" className="hover:text-[#666] transition-colors duration-300">ADMIN</Link>
        </div>
      </div>
    </footer>
  );
}
