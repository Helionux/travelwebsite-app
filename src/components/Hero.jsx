import React from 'react'
import Cathedral from '../assets/cathedral.jpg'

export default function Hero() {
  return (
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-center w-auto h-full bg-white/95 py-3">
              <img src={Cathedral} alt="Cathedral" className=" max-w-max object-fill"/>
          </div>
          
    </div>
  )
}
