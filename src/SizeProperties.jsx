import React from "react";

const SizePropertiesDemo = () => {
  return (
    <div className="space-y-16 p-8">

      {/* ---------------- WIDTH ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Width (w-*)</h2>

        <div className="flex gap-4">
          <div className="w-20 h-20 bg-blue-400 flex items-center justify-center">
            w-20
          </div>
          <div className="w-40 h-20 bg-blue-500 flex items-center justify-center">
            w-40
          </div>
          <div className="w-60 h-20 bg-blue-600 flex items-center justify-center">
            w-60
          </div>
        </div>
      </div>

      {/* ---------------- MIN-WIDTH ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Min-Width (min-w-*)</h2>

        <p className="text-sm mb-3">
          The box cannot shrink smaller than the min-width value.
        </p>

        <div className="w-20 min-w-40 h-20 bg-green-400 flex items-center justify-center overflow-hidden">
          min-w-40
        </div>
      </div>

      {/* ---------------- MAX-WIDTH ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Max-Width (max-w-*)</h2>

        <p className="text-sm mb-3">
          The box will grow but cannot exceed the max-width.
        </p>

        <div className="w-full max-w-60 h-20 bg-purple-400 flex items-center justify-center">
          max-w-60
        </div>
      </div>

      {/* ---------------- HEIGHT ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Height (h-*)</h2>

        <div className="flex gap-4">
          <div className="w-20 h-10 bg-red-400 flex items-center justify-center">
            h-10
          </div>
          <div className="w-20 h-20 bg-red-500 flex items-center justify-center">
            h-20
          </div>
          <div className="w-20 h-32 bg-red-600 flex items-center justify-center">
            h-32
          </div>
        </div>
      </div>

      {/* ---------------- MIN-HEIGHT ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Min-Height (min-h-*)</h2>

        <p className="text-sm mb-3">
          The element will not shrink below this height.
        </p>

        <div className="w-40 h-10 min-h-32 bg-teal-400 flex items-center justify-center">
          min-h-32
        </div>
      </div>

      {/* ---------------- MAX-HEIGHT ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">Max-Height (max-h-*)</h2>

        <p className="text-sm mb-3">
          The element will grow in height but stop at max-height.
        </p>

        <div className="w-40 h-60 max-h-32 overflow-y-scroll bg-orange-400 flex items-center justify-center">
          max-h-32  
        </div>
      </div>

    </div>
  );
};

export default SizePropertiesDemo;
