import LocalSearchCard from "./components/LocalSearchCard";
import ApiSearchCard from "./components/ApiSearchCard";

export default function App() {
  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">
        <div className="text-center mb-4">
          <h1 className="display-6 fw-bold text-primary">React Autocomplete Demo</h1>
          <p className="text-muted mb-0">
            Search instantly using local data or live API results.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <LocalSearchCard />
          </div>

          <div className="col-lg-6">
            <ApiSearchCard />
          </div>
        </div>
      </div>
    </div>
  );
}
