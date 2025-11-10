import React from 'react'

const Title = ({ title, subtitle, align = "center" }) => {
  const alignment = align === "left" ? "text-left" : "text-center";
  return (
    <div className={`mb-12 px-4 md:px-0 ${alignment}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{title}</h2>
      <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">{subtitle}</p>
    </div>
  )
}

export default Title
