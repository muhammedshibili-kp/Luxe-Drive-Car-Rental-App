import React, { useState } from 'react'
import { assets, ownerMenuLinks } from '../../assets/asset'
import { NavLink, useLocation } from 'react-router-dom'
import { UseAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

const Sidebar = () => {
  const { user, axios, fetchUser } = UseAppContext()
  const [image, setImage] = useState('')
  const location = useLocation()

  const UpdateImage = async () => {
    try {
      const formData = new FormData()
      formData.append('image', image)

      const { data } = await axios.post('/api/owner/update-image', formData)
      if (data.success) {
        fetchUser()
        toast.success(data.message)
        setImage('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col h-full bg-gradient-to-b from-gray-50 to-white border-r border-gray-200 shadow-lg px-5 py-6 rounded-r-2xl"
    >
      {/* Profile Section */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center mb-10 relative"
      >
        <motion.label
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          htmlFor="image"
          className="relative group cursor-pointer"
        >
          <motion.img
            src={
              image
                ? URL.createObjectURL(image)
                : user?.image ||
                  'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&'
            }
            alt=""
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-primary/30 transition-all duration-300 group-hover:ring-primary/50"
            whileHover={{ scale: 1.08, rotate: 1 }}
            transition={{ duration: 0.3 }}
          />
          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full shadow-md transition-all duration-200"
          >
            <img src={assets.edit_icon} alt="" className="w-3.5 h-3.5" />
          </motion.div>
        </motion.label>

        {image && (
          <motion.button
            onClick={UpdateImage}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-1 text-sm mt-3 bg-primary text-white px-4 py-1.5 rounded-full shadow hover:bg-primary/90 transition-all duration-200"
          >
            Save
            <img src={assets.check_icon} alt="" width={13} />
          </motion.button>
        )}

        <motion.p
          className="mt-4 text-gray-800 font-semibold text-lg tracking-wide"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {user?.name}
        </motion.p>
        <p className="text-gray-400 text-sm">Owner Dashboard</p>
      </motion.div>

      {/* Navigation Links */}
      <motion.div
        className="flex flex-col gap-1"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.07 },
          },
        }}
      >
        {ownerMenuLinks.map((link, index) => {
          const isActive = link.path === location.pathname
          return (
            <motion.div
              key={index}
              whileHover={{ x: 6, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <NavLink
                to={link.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
                }`}
              >
                <motion.img
                  src={isActive ? link.coloredIcon : link.icon}
                  alt=""
                  className="w-5 h-5"
                  whileHover={{ rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                />
                <span className="text-sm font-medium">{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-6 bg-primary rounded-full"
                  ></motion.div>
                )}
              </NavLink>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-auto text-center pt-6 border-t border-gray-100"
      >
        <p className="text-xs text-gray-400">© 2025 Rentify Admin</p>
      </motion.div>
    </motion.div>
  )
}

export default Sidebar
