"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { logout } from "@backend/actions/auth";
import Link from "next/link";
import Image from "next/image";

interface UserInfo {
  id: string;
  email: string;
}

interface ProfileClientProps {
  user: UserInfo;
  isAdmin: boolean;
  applications: any[];
  favorites: any[];
}

export default function ProfileClient({ user, isAdmin, applications, favorites }: ProfileClientProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-32 pb-16 px-6 md:px-12 font-space-mono relative">
        <div className="max-w-5xl mx-auto">
          
          {/* Header section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/20 pb-8 mb-12">
            <div>
              <h1 className="font-cormorant text-5xl md:text-6xl uppercase tracking-[0.1em] text-white">
                PROFILE
              </h1>
              <p className="text-white/50 mt-2 text-sm tracking-widest">{user.email}</p>
            </div>
            
            <div className="flex gap-4 mt-6 md:mt-0">
              {isAdmin && (
                <Link 
                  href="/admin" 
                  className="px-6 py-2 border border-gold/50 text-gold text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors"
                >
                  Admin Dashboard
                </Link>
              )}
              <button 
                onClick={() => logout()}
                className="px-6 py-2 border border-white/20 text-white text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Favorites Section */}
            <section>
              <h2 className="font-cormorant text-2xl uppercase tracking-[0.2em] mb-8 border-l-2 border-white pl-4">
                Saved Felines
              </h2>
              
              {favorites.length === 0 ? (
                <div className="p-8 border border-white/10 text-white/50 text-center text-sm italic font-cormorant">
                  No felines saved yet. <br/><br/>
                  <Link href="/adopt" className="text-white not-italic font-space-mono text-[10px] uppercase tracking-widest border-b border-white pb-1">
                    Explore the sanctuary
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {favorites.map((cat, i) => (
                    <motion.div 
                      key={cat.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group cursor-pointer border border-white/10 hover:border-white/30 transition-colors bg-[#050505]"
                    >
                      <Link href={`/adopt/${cat.id}`}>
                        <div className="aspect-[4/3] relative overflow-hidden">
                          {cat.image ? (
                            <Image 
                              src={cat.image} 
                              alt={cat.name} 
                              fill 
                              className="object-cover transition-transform duration-700 group-hover:scale-105" 
                            />
                          ) : (
                            <div className="w-full h-full bg-[#111] flex items-center justify-center">
                              <span className="text-xs text-white/20">NO IMAGE</span>
                            </div>
                          )}
                        </div>
                        <div className="p-4 flex justify-between items-center">
                          <h3 className="font-cormorant text-xl tracking-widest uppercase">{cat.name}</h3>
                          <span className="text-[10px] text-white/50">{cat.breed}</span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </section>

            {/* Applications Section */}
            <section>
              <h2 className="font-cormorant text-2xl uppercase tracking-[0.2em] mb-8 border-l-2 border-white pl-4">
                Your Applications
              </h2>

              {applications.length === 0 ? (
                <div className="p-8 border border-white/10 text-white/50 text-center text-sm italic font-cormorant">
                  No adoption applications submitted.
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map((app, i) => (
                    <motion.div 
                      key={app.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="border border-white/10 p-6 flex flex-col gap-4 bg-[#050505]"
                    >
                      <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 relative overflow-hidden rounded-full border border-white/20">
                            {app.cats?.image ? (
                              <Image src={app.cats.image} alt={app.cats.name} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full bg-[#222]" />
                            )}
                          </div>
                          <div>
                            <p className="text-[10px] text-white/50 tracking-widest uppercase mb-1">Application for</p>
                            <h3 className="font-cormorant text-xl tracking-wider">{app.cats?.name || 'Unknown'}</h3>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className={`text-[10px] px-3 py-1 uppercase tracking-widest border ${
                            app.status === 'approved' ? 'border-green-500/50 text-green-400 bg-green-900/10' :
                            app.status === 'rejected' ? 'border-red-500/50 text-red-400 bg-red-900/10' :
                            'border-yellow-500/50 text-yellow-400 bg-yellow-900/10'
                          }`}>
                            {app.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-[11px] text-white/60 leading-relaxed font-inter">
                        <span className="opacity-50">Applied on:</span> {new Date(app.created_at).toLocaleDateString()}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </section>
          </div>
          
        </div>
      </main>
    </>
  );
}
