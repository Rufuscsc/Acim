"use client"

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar =()=>{
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="flex justify-between mx-6 md:mx-20 mt-4 mb-4 relative">
            <div className="flex items-center justify-center gap-3">
                <Image src="/assets/loco.png" width="50" height="50" alt="acim"/>
                <h1 className="text-3xl font-medium">acim</h1>
            </div>
            <div className="hidden md:flex items-center gap-6 font-semibold">
                <Link href="">Create a store</Link>
                <Link href="">Advertise</Link>
                <Link href="">Affilate</Link>
                <Link href="">About</Link>
            </div>
            <div className="hidden md:block">
                <button className="bg-white text-[#1A1A2E] px-6 py-2 rounded-md font-medium shadow-sm hover:shadow-md transition-all">
                    Get Started
                </button>
            </div>
            <button className="block z-50 md:hidden" onClick={()=> setIsOpen(!isOpen)}>
                {isOpen ? <X size={28}/> : <Menu size={30}/>}
            </button>
            <div className={`
                fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-40 p-10 transform transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex flex-col mt-16 gap-8 font-semibold text-lg">
                <Link href="" onClick={()=>setIsOpen(false)}>Create a store</Link>
                <Link href="" onClick={()=>setIsOpen(false)}>Advertise</Link>
                <Link href="" onClick={()=>setIsOpen(false)}>Affilate</Link>
                <Link href="" onClick={()=>setIsOpen(false)}>About</Link>
                <button className="bg-[#1A1A2E] text-white px-6 py-2 rounded-md font-medium"> Get Started
                </button>
            </div>
            </div>
            {/* 6. OVERLAY (CLICKS TO CLOSE) */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/20 z-30 md:hidden" 
                    onClick={() => setIsOpen(false)}
                />
            )}
        </nav>
    );
}

export default Navbar;