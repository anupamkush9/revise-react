import { useEffect, useState } from "react";

export default function ApiSearchCard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const shouldShowEmptyState = searchTerm && isDropdownOpen && users.length === 0 && !loading;
  const shouldShowSuggestions = searchTerm && isDropdownOpen && users.length > 0 && !loading;

  const renderDropdownContent = () => {
    if (!searchTerm) {
      return (
        <p className="text-muted small mb-0">
          Type a name to fetch matching users.
        </p>
      );
    }

    if (loading) {
      return <div className="text-muted small">Loading suggestions...</div>;
    }

    if (shouldShowSuggestions) {
      return (
        <ul className="list-group">
          {users.map((user) => (
            <li
              key={user.id}
              className="list-group-item d-flex justify-content-between align-items-center"
              onClick={() => handleSelect(user.name)}
              style={{ cursor: "pointer" }}
            >
              <span>{user.name}</span>
              <span className="badge bg-secondary-subtle text-secondary">
                {user.email}
              </span>
            </li>
          ))}
        </ul>
      );
    }

    if (shouldShowEmptyState) {
      return <div className="alert alert-light mb-0">No user found</div>;
    }

    return null;
  };

  const handleSelect = (value) => {
    setSearchTerm(value);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      setUsers([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/users?name_like=${encodeURIComponent(trimmedSearch)}`)
      .then((response) => response.json())
      .then((data) => {
        const filtered = data.filter((user) =>
          user.name.toLowerCase().includes(trimmedSearch.toLowerCase())
        );
        setUsers(filtered);
      })
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, [searchTerm]);

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0">API Search</h2>
          <span className="badge bg-primary-subtle text-primary">Live Data</span>
        </div>

        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Search API users..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsDropdownOpen(true);
          }}
          onFocus={() => setIsDropdownOpen(true)}
        />

        <div className="mt-3">{renderDropdownContent()}</div>
      </div>
    </div>
  );
}
