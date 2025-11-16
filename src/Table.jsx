import React from "react";

const TailwindTableProperties = () => {
  return (
    <div className="space-y-16 p-10">

      {/* ---------------- BORDER COLLAPSE ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">1. border-collapse</h2>

        <table className="table-auto border-collapse border border-gray-500 w-1/2">
          <thead className="bg-blue-300">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Age</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-3 py-2">Anupam</td>
              <td className="border px-3 py-2">26</td>
            </tr>
          </tbody>
        </table>

        <p className="text-sm mt-3 text-gray-600">
          <b>border-collapse:</b> All borders collapse into a single border.
        </p>
      </div>

      {/* ---------------- BORDER SEPARATE WITH SPACING ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">2. border-separate + border-spacing</h2>

        <table className="table-auto border-separate border-spacing-4 border border-gray-500 w-1/2">
          <thead className="bg-green-300">
            <tr>
              <th className="border px-3 py-2">Product</th>
              <th className="border px-3 py-2">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-3 py-2">Keyboard</td>
              <td className="border px-3 py-2">$25</td>
            </tr>
          </tbody>
        </table>

        <p className="text-sm mt-3 text-gray-600">
          <b>border-separate:</b> Borders stay separate and spacing is visible.<br />
          <b>border-spacing:</b> Adds space between table cells.
        </p>
      </div>

      {/* ---------------- BORDER SPACING X & Y ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">3. border-spacing-x / border-spacing-y</h2>

        <table className="table-auto border-separate border-spacing-x-8 border-spacing-y-2 border border-gray-600 w-1/2">
          <thead className="bg-purple-300">
            <tr>
              <th className="border px-3 py-2">City</th>
              <th className="border px-3 py-2">Country</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-3 py-2">Indore</td>
              <td className="border px-3 py-2">India</td>
            </tr>
          </tbody>
        </table>

        <p className="text-sm mt-3 text-gray-600">
          <b>border-spacing-x:</b> Horizontal spacing<br />
          <b>border-spacing-y:</b> Vertical spacing
        </p>
      </div>

      {/* ---------------- TABLE-LAYOUT ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">4. table-layout (auto vs fixed)</h2>

        <div className="grid grid-cols-2 gap-10">

          {/* table-auto */}
          <div>
            <h3 className="font-semibold mb-2">table-auto (default)</h3>
            <table className="table-auto border border-gray-500 w-full">
              <thead className="bg-yellow-300">
                <tr>
                  <th className="border px-3 py-2">Column 1</th>
                  <th className="border px-3 py-2">Column 2 (auto width)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-3 py-2">Short</td>
                  <td className="border px-3 py-2">
                    Long text stretches the column width.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* table-fixed */}
          <div>
            <h3 className="font-semibold mb-2">table-fixed</h3>
            <table className="table-fixed border border-gray-500 w-full">
              <thead className="bg-yellow-300">
                <tr>
                  <th className="border px-3 py-2 w-1/3">Column 1</th>
                  <th className="border px-3 py-2 w-2/3">Column 2 (fixed width)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-3 py-2">Short</td>
                  <td className="border px-3 py-2 truncate">
                    This long text gets truncated instead of expanding width.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* ---------------- CAPTION-SIDE ---------------- */}
      <div>
        <h2 className="text-xl font-bold mb-4">5. caption-side (top & bottom)</h2>

        {/* Caption TOP */}
        <h3 className="font-semibold mb-1">caption-top</h3>
        <table className="table-auto border border-gray-500 w-1/2 mb-8">
          <caption className="caption-top font-bold pb-2">Top Caption Table</caption>

          <thead className="bg-red-300">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-3 py-2">Aarti</td>
              <td className="border px-3 py-2">Developer</td>
            </tr>
          </tbody>
        </table>

        {/* Caption BOTTOM */}
        <h3 className="font-semibold mb-1">caption-bottom</h3>
        <table className="table-auto border border-gray-500 w-1/2">
          <caption className="caption-bottom font-bold pt-2">Bottom Caption Table</caption>

          <thead className="bg-red-300">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-3 py-2">Rahul</td>
              <td className="border px-3 py-2">Manager</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default TailwindTableProperties;
