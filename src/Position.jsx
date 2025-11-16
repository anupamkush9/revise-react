import React from "react";

const PositionExamples = () => {
  return (
    <div className="space-y-20 p-8">

      {/* ----------------- STATIC DEMO ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Position: static (default)</h2>

        <div className="border-2 border-dotted border-black inline-block p-2">
          <div className="inline-block bg-blue-400 w-24 h-24 m-1 ">
            One
          </div>

          <div className="inline-block bg-yellow-400 w-24 h-24 m-1 ">
            Two (static)
          </div>

          <div className="inline-block bg-blue-400 w-24 h-24 m-1 ">
            Three
          </div>
        </div>
      </div>

      {/* ----------------- RELATIVE DEMO ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Position: relative Example</h2>

        <div className="border-2 border-dotted border-black inline-block p-2">
          <div className="inline-block bg-red-400 w-24 h-24 m-1 ">
            One
          </div>

          <div className="inline-block bg-green-400 w-24 h-24 m-1 relative top-10 left-10 ">
            Two (relative)
          </div>

          <div className="inline-block bg-red-400 w-24 h-24 m-1">
            Three
          </div>

          <div className="inline-block bg-red-400 w-24 h-24 m-1">
            Four
          </div>
        </div>
      </div>

      {/* ----------------- ABSOLUTE DEMO ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Position: absolute Example</h2>

        <div className="relative border-2 border-dotted border-black inline-block p-2">
          <div className="inline-block bg-red-400 w-24 h-24 m-1 ">
            One
          </div>

          <div className="bg-green-400 w-24 h-24 absolute top-5 left-5 ">
            Two (absolute)
          </div>

          <div className="inline-block bg-red-400 w-24 h-24 m-1 ">
            Three
          </div>

          <div className="inline-block bg-red-400 w-24 h-24 m-1 ">
            Four
          </div>
        </div>
      </div>

      {/* ----------------- FIXED DEMO ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Position: fixed</h2>

        <p className="text-sm mb-3">
          Scroll the page — the yellow box stays fixed at the bottom right.
        </p>

        <div className="fixed bottom-5 right-5 w-24 h-24 bg-yellow-400 text-black flex justify-center items-center  shadow-lg">
          Fixed
        </div>

        <div className="h-40 bg-gray-200 mt-6"></div>
        <div className="h-40 bg-gray-300"></div>
      </div>

      {/* ----------------- STICKY DEMO ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Position: sticky</h2>

        <div className="h-80 overflow-y-scroll border-2 border-gray-400 p-2 bg-gray-50">
          <div className="sticky top-0 bg-purple-500 text-white p-2 ">
            Sticky Header
          </div>

          <div className="h-[600px] p-2">
            Scroll to see sticky effect...
          </div>
        </div>
      </div>

    </div>
  );
};

export default PositionExamples;
