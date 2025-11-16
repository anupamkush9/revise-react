import React from "react";

const FlexGrowShrinkDemo = () => {
  return (
    <div className="p-6 space-y-10">

      <h1 className="text-3xl font-bold text-center mb-6">
        Flex Grow & Shrink Demo
      </h1>

      {/* ---------------- GROW DEMO ---------------- */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Grow Example</h2>
        <p className="mb-4 text-gray-600">
          The middle box uses <span className="font-bold">grow</span>, so it 
          expands to fill remaining space.
        </p>

        <div className="flex border p-4 gap-4">
          <div className="w-20 h-16 bg-blue-300 flex items-center justify-center rounded">
            Box 1
          </div>

          {/* Box with grow */}
          <div className="h-16 bg-green-300 flex items-center justify-center grow rounded">
            grow
          </div>

          <div className="w-20 h-16 bg-blue-300 flex items-center justify-center rounded">
            Box 3
          </div>
        </div>
      </div>

      {/* ---------------- SHRINK DEMO ---------------- */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Shrink Example</h2>
        <p className="mb-4 text-gray-600">
          The middle box uses <span className="font-bold">shrink-0</span>, so it 
          refuses to shrink even when space is low.
        </p>

        <div className="flex border p-4 gap-4 overflow-hidden">
          <div className="w-64 h-16 bg-purple-300 flex items-center justify-center rounded">
            Wide Box
          </div>

          {/* Box with shrink-0 */}
          <div className="w-64 h-16 bg-yellow-300 flex items-center justify-center shrink-0 rounded">
            shrink-0
          </div>

          <div className="w-64 h-16 bg-purple-300 flex items-center justify-center rounded">
            Wide Box
          </div>
        </div>
      </div>

      {/* ---------------- COMBINED DEMO ---------------- */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Grow + Shrink Together</h2>
        <p className="mb-4 text-gray-600">
          This shows how <span className="font-bold">grow</span> and 
          <span className="font-bold">shrink-0</span> behave in the same row.
        </p>

        <div className="flex border p-4 gap-4 overflow-hidden">
          {/* shrink-0 box refuses to shrink */}
          <div className="w-72 h-16 bg-red-300 flex items-center justify-center shrink-0 rounded">
            shrink-0
          </div>

          {/* grow box expands */}
          <div className="h-16 bg-green-300 flex items-center justify-center grow rounded">
            grow
          </div>

          {/* normal box shrinks by default */}
          <div className="w-72 h-16 bg-blue-300 flex items-center justify-center rounded">
            normal (shrink)
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlexGrowShrinkDemo;
