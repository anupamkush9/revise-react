import React from "react";

const TransitionExamples = () => {
  const commonBox =
    "w-32 h-32 rounded-lg flex items-center justify-center text-white font-semibold cursor-pointer";

  return (
    <div className="space-y-20 p-8">

      {/* ----------------- GENERIC TRANSITION ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Basic Transition</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-blue-500 transition duration-300 hover:bg-blue-700`}
          >
            Hover Me
          </div>

          <div
            className={`${commonBox} bg-green-500 transition-all duration-500 hover:w-40 hover:h-40`}
          >
            Size
          </div>
        </div>
      </div>

      {/* ----------------- COLORS TRANSITION ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">transition-colors</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-purple-500 transition-colors duration-500 hover:bg-purple-700`}
          >
            Colors
          </div>

          <div
            className={`${commonBox} bg-yellow-500 transition-colors duration-300 hover:text-black hover:bg-yellow-300`}
          >
            Text + BG
          </div>
        </div>
      </div>

      {/* ----------------- OPACITY TRANSITION ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">transition-opacity</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-red-500 transition-opacity duration-500 hover:opacity-50`}
          >
            Fade
          </div>

          <div
            className={`${commonBox} bg-indigo-500 transition-opacity duration-300 hover:opacity-0`}
          >
            Hide
          </div>
        </div>
      </div>

      {/* ----------------- TRANSFORM ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">transition-transform</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-blue-600 transition-transform duration-500 hover:scale-125`}
          >
            Scale
          </div>

          <div
            className={`${commonBox} bg-pink-500 transition-transform duration-300 hover:rotate-45`}
          >
            Rotate
          </div>

          <div
            className={`${commonBox} bg-teal-500 transition-transform duration-300 hover:translate-x-6`}
          >
            Move →
          </div>
        </div>
      </div>

      {/* ----------------- SHADOW ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">transition-shadow</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-gray-700 text-white transition-shadow duration-300 hover:shadow-xl`}
          >
            Shadow
          </div>

          <div
            className={`${commonBox} bg-gray-500 transition-shadow duration-500 hover:shadow-2xl`}
          >
            Shadow+
          </div>
        </div>
      </div>

      {/* ----------------- DURATION COMPARISON ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Duration Comparison</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-orange-500 transition-all duration-75 hover:scale-125`}
          >
            75ms
          </div>

          <div
            className={`${commonBox} bg-orange-500 transition-all duration-300 hover:scale-125`}
          >
            300ms
          </div>

          <div
            className={`${commonBox} bg-orange-500 transition-all duration-700 hover:scale-125`}
          >
            700ms
          </div>

          <div
            className={`${commonBox} bg-orange-500 transition-all duration-1000 hover:scale-125`}
          >
            1000ms
          </div>
        </div>
      </div>

      {/* ----------------- EASING DEMO ----------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Ease Functions</h2>

        <div className="flex gap-6">
          <div
            className={`${commonBox} bg-black transition-all duration-500 ease-linear hover:translate-x-10`}
          >
            linear
          </div>

          <div
            className={`${commonBox} bg-black transition-all duration-500 ease-in hover:translate-x-10`}
          >
            ease-in
          </div>

          <div
            className={`${commonBox} bg-black transition-all duration-500 ease-out hover:translate-x-10`}
          >
            ease-out
          </div>

          <div
            className={`${commonBox} bg-black transition-all duration-500 ease-in-out hover:translate-x-10`}
          >
            in-out
          </div>
        </div>
      </div>

    </div>
  );
};

export default TransitionExamples;
