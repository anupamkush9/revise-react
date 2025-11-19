import AuthControl from "./components/AuthControl";
import CounterControl from "./components/CounterControl";
import UserComponent from "./components/UserComponent";
import "./App.css"

function App() {
  return (
    <>
      <h1 className="text-3xl font-bold text-gray-900 mb-4 flex flex-row justify-center align-center mt-5">
        Welcome to Redux React App
      </h1>

      <div className="flex flex-row justify-center items-center" style={{ textAlign: "center", marginTop: "50px" }}>
        <CounterControl />
          <AuthControl />
        <UserComponent />
      </div>
    </>
  );
}
export default App;
