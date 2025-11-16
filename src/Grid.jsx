import React from "react";

const Gird = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">College Time Table</h1>

      {/* OUTER GRID */}
      <div className="grid grid-cols-6 gap-1 text-center border border-gray-300">

        {/* HEADER */}
        <div className="p-3 bg-gray-300 font-bold border">Time</div>
        <div className="p-3 bg-gray-300 font-bold border">Monday</div>
        <div className="p-3 bg-gray-300 font-bold border">Tuesday</div>
        <div className="p-3 bg-gray-300 font-bold border">Wednesday</div>
        <div className="p-3 bg-gray-300 font-bold border">Thursday</div>
        <div className="p-3 bg-gray-300 font-bold border">Friday</div>

        {/* Row 1 */}
        <div className="p-3 bg-gray-100 border">9–10 AM</div>
        <div className="p-3 bg-blue-100 border col-span-2">Math (col-span-2)</div>
        <div className="p-3 bg-yellow-100 border">Chemistry</div>
        <div className="p-3 bg-red-100 border">Computer</div>
        <div className="p-3 bg-purple-100 border">English</div>

        {/* Row 2 */}
        <div className="p-3 bg-gray-100 border">10–11 AM</div>
        <div className="p-3 bg-blue-100 border">Math</div>
        <div className="p-3 bg-green-100 border row-span-2">
          Physics (row-span-2)
        </div>
        <div className="p-3 bg-yellow-100 border">Chem Lab</div>
        <div className="p-3 bg-red-100 border">Computer</div>
        <div className="p-3 bg-purple-100 border">English</div>

        {/* Row 3 – Shows row-span effect clearly */}
        <div className="p-3 bg-gray-100 border">11–12 PM</div>
        <div className="p-3 bg-blue-100 border">Biology</div>
        {/* physics continues here due to row-span */}
        <div className="p-3 bg-yellow-100 border col-span-2">
          Chemistry Lab (col-span-2)
        </div>
        <div className="p-3 bg-purple-100 border">Library</div>

        {/* LUNCH BREAK — Full width using col-span */}
        <div className="p-3 bg-orange-200 font-bold border col-span-6">
          Lunch Break (12–1 PM) (col-span-6)
        </div>

        {/* Row 5 */}
        <div className="p-3 bg-gray-100 border">1–2 PM</div>
        <div className="p-3 bg-blue-100 border">Biology</div>
        <div className="p-3 bg-green-100 border">Physics Lab</div>
        <div className="p-3 bg-yellow-100 border row-span-2">
          Project Work (row-span-2)
        </div>
        <div className="p-3 bg-red-100 border">Sports</div>
        <div className="p-3 bg-purple-100 border">English</div>

        {/* Row 6 */}
        <div className="p-3 bg-gray-100 border">2–3 PM</div>
        <div className="p-3 bg-blue-100 border col-span-2">
          Seminar (col-span-2)
        </div>
        {/* project work continues from row-span */}
        <div className="p-3 bg-red-100 border">Sports</div>
        <div className="p-3 bg-purple-100 border">English</div>

        {/* Row 7 */}
        <div className="p-3 bg-gray-100 border">3–4 PM</div>
        <div className="p-3 bg-blue-100 border">Biology</div>
        <div className="p-3 bg-green-100 border">Meeting</div>
        <div className="p-3 bg-yellow-100 border col-span-3">
          Workshop (col-span-3)
        </div>

      </div>
    </div>
  );
};

export default Gird;
