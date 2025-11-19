import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../features/counter/counterSlice";

function Counter() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.count);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white/90 backdrop-blur-lg w-full max-w-sm p-8 rounded-2xl shadow-xl text-center">

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Shared Counter State
        </h1>

        {/* Count Display */}
        <div className="text-6xl font-extrabold text-blue-600 mb-6">
          {count}
        </div>

        <p className="text-gray-500 text-sm mb-8">
          This value is stored in Redux global state.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => dispatch(decrement())}
            className="px-5 py-3 bg-red-500 text-white rounded-xl shadow-md 
                       hover:bg-red-600 transition-all font-semibold"
          >
            -
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="px-5 py-3 bg-gray-400 text-white rounded-xl shadow-md 
                       hover:bg-gray-500 transition-all font-semibold"
          >
            Reset
          </button>

          <button
            onClick={() => dispatch(increment())}
            className="px-5 py-3 bg-green-500 text-white rounded-xl shadow-md 
                       hover:bg-green-600 transition-all font-semibold"
          >
            +
          </button>
        </div>

      </div>
    </div>
  );
}

export default Counter;
