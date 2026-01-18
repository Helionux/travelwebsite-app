import React from 'react'
import wordmark from '../assets/wordmark.svg'
import { Globe } from 'lucide-react'
export default function Navabar() {

    const Links = [
    {
        href: "/", 
        name: "Accueil"
    },
    {
        href: "/hotel",
        name: "Hotels"
    },
    {
        href: "/restaurant",
        name: "Restaurants"
    }

]


  return (
      <header className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between w-full bg-white/95 py-3">
            <div className="font-bold text-2xl">
                <img src={wordmark} alt="Logo" className="w-45 h-auto"/>
              </div>
              
            <nav className="hidden md:flex gap-3">
                {
                    Links.map((link, index) => (
                        <a href={link.href} key={index} className=" px-3 py-1 rounded-[100px] hover:bg-gray-200 text-[#002b11] font-bold font-trip">{link.name}</a>
                    ))
                }
              </nav>
              <div className="flex gap-3 font-trip font-bold">
                  <button className="px-4 py-1 rounded-[100px] hover:bg-gray-200 flex items-center gap-2 divide-y">
                      <Globe size={16}/>
                    USD</button>
                  <button className="px-4 py-1 rounded-[100px] text-white bg-[#002b11]">Sign in</button>
              </div>
          </div>  
    </header>
  )
}
