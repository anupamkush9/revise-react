import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/userSlice";

function UserComponent() {
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const { users, loading, error } = useSelector((state) => state.users);
  
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-blue-600">
        Loading users...
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-screen text-red-600 text-lg font-medium">
        Error: {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center">
      <div className="bg-white/90 backdrop-blur-lg w-full max-w-4xl p-8 rounded-3xl shadow-xl border border-gray-200">

        {/* Header */}
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          User List
        </h1>

        {/* Table Wrapper */}
        <div className="overflow-x-auto rounded-2xl shadow-md">
          <table className="w-full border-collapse overflow-hidden">
            <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold">ID</th>
                <th className="py-4 px-6 text-left text-sm font-semibold">Name</th>
                <th className="py-4 px-6 text-left text-sm font-semibold">Email</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50 transition-all`}
                >
                  <td className="py-4 px-6 text-gray-700 font-medium">
                    {user.id}
                  </td>
                  <td className="py-4 px-6 text-gray-800 font-semibold">
                    {user.name}
                  </td>
                  <td className="py-4 px-6 text-gray-600">{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default UserComponent;
