import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
  return (
    <header className='fixed top-0 left-0 w-full border-b border-gray-200 p-3 mb-20'>
      <nav className='flex flex-row items-center justify-between p-2'>
        <div className='flex items-center gap-3'>
          <Image
            src="/logo.jpg"
            alt="DevPath logo"
            width={36}
            height={36}
            className='rounded-sm'
            priority
          />
          <Link href={"/"} className='text-2xl font-semibold tracking-tight'>
            DevPath
          </Link>
        </div>

        <div className='mr-2.5'>
          <ul className='flex items-center gap-4 text-gray-800 mr-2.5'>
            <li>
              <Link href={"/roadmap"} className='hover:text-black'>
                RoadMap
              </Link>
            </li>
            <li>
              <Link href={"/about"} className='hover:text-black'>
                About
              </Link>
            </li>
          </ul>
        </div>
        
      </nav>
    </header>
  )
}

export default Navbar