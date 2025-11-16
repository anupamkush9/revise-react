import React from "react";

const BorderOutlineExamples = () => {
  return (
    <div className="p-10 space-y-16">

      {/* BORDER RADIUS */}
      <section>
        <h2 className="text-xl font-bold mb-4">Border Radius</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-blue-300 border border-black rounded-none flex items-center justify-center">
            rounded-none
          </div>
          <div className="w-32 h-32 bg-blue-300 border border-black rounded-md flex items-center justify-center">
            rounded-md
          </div>
          <div className="w-32 h-32 bg-blue-300 border border-black rounded-full flex items-center justify-center">
            rounded-full
          </div>
        </div>
      </section>

      {/* BORDER WIDTH */}
      <section>
        <h2 className="text-xl font-bold mb-4">Border Width</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-green-300 border border-2 border-black flex items-center justify-center">
            border-2
          </div>
          <div className="w-32 h-32 bg-green-300 border border-4 border-black flex items-center justify-center">
            border-4
          </div>
          <div className="w-32 h-32 bg-green-300 border border-8 border-black flex items-center justify-center">
            border-8
          </div>
        </div>
      </section>

      {/* BORDER COLOR */}
      <section>
        <h2 className="text-xl font-bold mb-4">Border Color</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 border-4 border-red-500 bg-white flex items-center justify-center">
            red
          </div>
          <div className="w-32 h-32 border-4 border-blue-500 bg-white flex items-center justify-center">
            blue
          </div>
          <div className="w-32 h-32 border-4 border-green-500 bg-white flex items-center justify-center">
            green
          </div>
        </div>
      </section>

      {/* BORDER STYLE */}
      <section>
        <h2 className="text-xl font-bold mb-4">Border Style</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 border-4 border-black border-solid flex items-center justify-center">
            solid
          </div>
          <div className="w-32 h-32 border-4 border-black border-dashed flex items-center justify-center">
            dashed
          </div>
          <div className="w-32 h-32 border-4 border-black border-dotted flex items-center justify-center">
            dotted
          </div>
        </div>
      </section>

      {/* OUTLINE WIDTH */}
      <section>
        <h2 className="text-xl font-bold mb-4">Outline Width</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-purple-300 outline outline-2 outline-black flex items-center justify-center">
            outline-2
          </div>
          <div className="w-32 h-32 bg-purple-300 outline outline-4 outline-black flex items-center justify-center">
            outline-4
          </div>
          <div className="w-32 h-32 bg-purple-300 outline outline-8 outline-black flex items-center justify-center">
            outline-8
          </div>
        </div>
      </section>

      {/* OUTLINE COLOR */}
      <section>
        <h2 className="text-xl font-bold mb-4">Outline Color</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-white outline outline-4 outline-red-500 flex items-center justify-center">
            red
          </div>
          <div className="w-32 h-32 bg-white outline outline-4 outline-blue-500 flex items-center justify-center">
            blue
          </div>
          <div className="w-32 h-32 bg-white outline outline-4 outline-green-500 flex items-center justify-center">
            green
          </div>
        </div>
      </section>

      {/* OUTLINE STYLE */}
      <section>
        <h2 className="text-xl font-bold mb-4">Outline Style</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-yellow-300 outline outline-4 outline-black outline-solid flex items-center justify-center">
            solid
          </div>
          <div className="w-32 h-32 bg-yellow-300 outline outline-4 outline-black outline-dashed flex items-center justify-center">
            dashed
          </div>
          <div className="w-32 h-32 bg-yellow-300 outline outline-4 outline-black outline-dotted flex items-center justify-center">
            dotted
          </div>
        </div>
      </section>

      {/* OUTLINE OFFSET */}
      <section>
        <h2 className="text-xl font-bold mb-4">Outline Offset</h2>
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-teal-300 outline outline-4 outline-black outline-offset-2 flex items-center justify-center">
            offset-2
          </div>
          <div className="w-32 h-32 bg-teal-300 outline outline-4 outline-black outline-offset-4 flex items-center justify-center">
            offset-4
          </div>
          <div className="w-32 h-32 bg-teal-300 outline outline-4 outline-black outline-offset-8 flex items-center justify-center">
            offset-8
          </div>
        </div>
      </section>

    </div>
  );
};

export default BorderOutlineExamples;
