import { useState } from "react";

export default function LocalSearchCard() {
  const localUsers = [
    "Anupam",
    "Aman",
    "Rahul",
    "Rohit",
    "Sachin",
    "Virat",
    "Dhoni",
    "Priya",
    "Pooja",
    "Neha",
    "Karan",
    "Ajay",
    "Ramesh",
    "Suresh",
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredUsers = localUsers.filter((user) =>
    user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const shouldShowEmptyState = searchTerm && isDropdownOpen && filteredUsers.length === 0;
  const shouldShowSuggestions = searchTerm && isDropdownOpen && filteredUsers.length > 0;

  const renderDropdownContent = () => {
    if (!searchTerm) {
      return (
        <p className="text-muted small mb-0">
          Start typing to see instant suggestions.
        </p>
      );
    }

    if (shouldShowSuggestions) {
      return (
        <ul className="list-group">
          {filteredUsers.map((user, index) => (
            <li
              key={`${user}-${index}`}
              className="list-group-item d-flex justify-content-between align-items-center"
              onClick={() => handleSelect(user)}
              style={{ cursor: "pointer" }}
            >
              <span>{user}</span>
              <span className="badge bg-light text-dark">Local</span>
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

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0">Local Search</h2>
          <span className="badge bg-success-subtle text-success">No API</span>
        </div>

        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Search local users..."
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
