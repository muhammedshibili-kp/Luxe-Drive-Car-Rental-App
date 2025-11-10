import React from 'react'
import { assets } from '../assets/asset'

const Footer = () => {
  return (
    <div className='bg-gray-100 text-gray-700 pt-12 px-6 md:px-16 lg:px-24 xl:px-32'>
      <div className='flex flex-wrap justify-between gap-12 md:gap-6'>

        {/* Logo & Description */}
        <div className='max-w-80'>
          <img src={assets.logo} alt="logo" className='mb-4 h-10 md:h-12' />
          <p className='text-sm text-gray-600 leading-relaxed'>
            LuxeDrive offers a premium car rental experience designed for comfort, style, and convenience. Whether you're traveling for business, a weekend getaway, or a special occasion, LuxeDrive provides a wide range of luxury and economy vehicles to suit every need.
          </p>

          {/* Social Icons */}
          <div className='flex items-center gap-4 mt-5'>
            <a href='#' className='transition-transform transform hover:scale-110'><img src={assets.facebook_logo} alt='facebook-logo' className='w-6 h-6' /></a>
            <a href='#' className='transition-transform transform hover:scale-110'><img src={assets.instagram_logo} alt='instagram-logo' className='w-6 h-6' /></a>
            <a href='#' className='transition-transform transform hover:scale-110'><img src={assets.twitter_logo} alt='X-logo' className='w-6 h-6' /></a>
            <a href='#' className='transition-transform transform hover:scale-110'><img src={assets.gmail_logo} alt='google-logo' className='w-6 h-6' /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className='text-lg text-gray-800 font-semibold mb-2'>QUICK LINKS</h2>
          <ul className='flex flex-col gap-2 text-sm'>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Home</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Browse Cars</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>List Your Cars</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>About Us</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className='text-lg text-gray-800 font-semibold mb-2'>RESOURCES</h2>
          <ul className='flex flex-col gap-2 text-sm'>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Help Center</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Terms And Services</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Privacy Policy</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Insurance</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className='text-lg text-gray-800 font-semibold mb-2'>CONTACT</h2>
          <ul className='flex flex-col gap-2 text-sm'>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>LuxeDrive</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>San Francisco, CA 94107</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>+1 234 56789</a></li>
            <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>info@example.com</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <hr className='border-gray-300 mt-8' />

      {/* Bottom */}
      <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5 text-sm text-gray-500'>
        <p>© {new Date().getFullYear()} . All rights reserved.</p>
        <ul className='flex items-center gap-4'>
          <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Privacy</a></li><span> | </span>
          <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Terms</a></li><span> | </span>
          <li><a href="#" className='hover:text-gray-900 transition-colors duration-300'>Cookies</a></li><span> | </span>
        </ul>
      </div>
    </div>
  )
}

export default Footer
