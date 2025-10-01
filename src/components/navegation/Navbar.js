
"use client";
import Link from 'next/link'

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-aa backdrop-blur-md font-luxury text-[#584738]  z-50">

    {/* Texto grande y centrado */}
      <div className="bg-navy text-[#F1EADA] flex items-center justify-center gap-6 py-2 px-4 text-center text-sm md:text-base">
        <h2 className="font-semibold">Let's live a life with purpose</h2>
      </div>

      <div className="max-w-full mx-auto px-6 md:px-20 flex items-center justify-between h-24">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <Link href="/">
            <Image src="/assets/logo.png" alt="LDF" width={200} height={50} priority />
          </Link>
          
        </div>

        {/* Botón menú hamburguesa - visible en sm y xs */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center space-y-1"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#584738] transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-[#584738] transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
          <span className={`block w-6 h-0.5 bg-[#584738] transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
        </button>

        {/* Enlaces del Navbar */}
        <div className={`flex-col md:flex-row md:flex space-y-4 md:space-y-0 md:space-x-12 text-[#031022] font-bold text-lg absolute md:static top-24 left-0 w-full md:w-auto bg-[#FFFFFF]/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none px-6 md:px-0 py-6 md:py-0 transition-all duration-300 ease-in-out ${isOpen ? "flex" : "hidden"}`}>
        
        <Link href="/" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
           Home
          </Link>
          <Link href="/about" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
           About
          </Link>
          <Link href="/sell" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
          Sell & Real State
          </Link>
          <Link href="/software" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
          Software
          </Link>
          <Link href="/about" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
          Capital
          </Link>
          <Link href="/http://localhost:3001/" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
          Empire
          </Link>
          <Link href="/contact" className="hover:text-[#B59E7D] transition" onClick={() => setIsOpen(false)}>
          Contact
          </Link>
        </div>
      </div>

      
    </nav>
  );
}
