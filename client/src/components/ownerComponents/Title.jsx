import React from "react";

const Title = ({ title, subtitle }) => {
  return (
    <div className="my-10">
      {/* Title */}
      <div className="flex items-center gap-3">
        {/* Accent Bar */}
        <div className="w-1 h-10 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full shadow-md"></div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
          {title}
        </h2>
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-gray-500 text-base md:text-lg mt-3 ml-4 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Title;
