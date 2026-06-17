import { logout } from "@backend/actions/auth";
import Link from "next/link";
import { Cat, FileText, Settings, LogOut, LayoutDashboard } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#050505] border-r border-[#111] flex flex-col">
        <div className="p-8 border-b border-[#111]">
          <Link href="/admin" className="font-cormorant text-[24px] uppercase font-light tracking-[0.2em] text-gold">
            FELIDAE<br/>
            <span className="text-[12px] text-[#666] tracking-[0.4em]">ADMIN</span>
          </Link>
        </div>

        <nav className="flex-1 py-8 flex flex-col gap-2">
          <Link 
            href="/admin" 
            className="flex items-center gap-4 px-8 py-4 font-inter text-[11px] uppercase tracking-[0.3em] text-[#888] hover:text-white hover:bg-[#111] transition-colors border-l-2 border-transparent hover:border-gold"
          >
            <LayoutDashboard size={16} />
            OVERVIEW
          </Link>
          <Link 
            href="/admin/applications" 
            className="flex items-center gap-4 px-8 py-4 font-inter text-[11px] uppercase tracking-[0.3em] text-[#888] hover:text-white hover:bg-[#111] transition-colors border-l-2 border-transparent hover:border-gold"
          >
            <FileText size={16} />
            APPLICATIONS
          </Link>
          <Link 
            href="/admin/felines" 
            className="flex items-center gap-4 px-8 py-4 font-inter text-[11px] uppercase tracking-[0.3em] text-[#888] hover:text-white hover:bg-[#111] transition-colors border-l-2 border-transparent hover:border-gold"
          >
            <Cat size={16} />
            FELINES
          </Link>
          <Link 
            href="/admin/settings" 
            className="flex items-center gap-4 px-8 py-4 font-inter text-[11px] uppercase tracking-[0.3em] text-[#888] hover:text-white hover:bg-[#111] transition-colors border-l-2 border-transparent hover:border-gold"
          >
            <Settings size={16} />
            SETTINGS
          </Link>
        </nav>

        <div className="p-8 border-t border-[#111]">
          <form action={logout}>
            <button 
              type="submit" 
              className="w-full flex items-center gap-4 font-inter text-[11px] uppercase tracking-[0.3em] text-[#666] hover:text-red-400 transition-colors"
            >
              <LogOut size={16} />
              LOGOUT
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-16 max-h-screen overflow-y-auto">
        {children}
      </main>

    </div>
  );
}
