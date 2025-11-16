import React, { useState } from "react";

const DarkModeCard = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    // Parent container gets "dark" class
    <div className={isDark ? "dark min-h-screen p-8" : "min-h-screen p-8"}>

      {/* Toggle Button */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="
          px-4 py-2 mb-6 rounded 
          bg-blue-500 text-white 
          dark:bg-yellow-400 dark:text-black
        "
      >
        Toggle Dark Mode
      </button>

      {/* Example Component */}
      <div
        className="
          p-6 rounded-xl shadow-lg 
          bg-white text-gray-800 
          dark:bg-gray-900 dark:text-gray-200 
          transition-all duration-100
        "
      >
        <h2 className="text-2xl font-bold mb-3">Dark Mode Component</h2>
        <p>
          This component switches between <span className="font-semibold">light</span> 
          and <span className="font-semibold">dark</span> themes using Tailwind 4's 
          <code>dark:</code> classes.
        </p>
      </div>

    </div>
  );
};

export default DarkModeCard;
