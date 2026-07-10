import React from "react";
import { FiSearch, FiMapPin, FiBriefcase } from "react-icons/fi";

export default function Hero({
  search,
  setSearch,
  location,
  setLocation,
  selectedDept,
  setSelectedDept,
  locations = [],
  departments = []
}) {
  return (
    <header className="hero-section">
      <h1 className="hero-title">
        Discover Your Next <span>Career Milestone</span>
      </h1>
      <p className="hero-subtitle">
        Apply to top-tier roles or manage incoming candidates in our beginner-friendly tracking ecosystem.
      </p>

      <div className="search-container">
        <div className="search-input-group divider">
          <FiSearch />
          <input
            type="text"
            className="search-input"
            placeholder="Search by job title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="search-input-group">
          <FiMapPin />
          <select
            className="search-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="All">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-tags">
        <button
          className={`filter-tag ${selectedDept === "All" ? "active" : ""}`}
          onClick={() => setSelectedDept("All")}
        >
          All Categories
        </button>
        {departments.map((dept) => (
          <button
            key={dept}
            className={`filter-tag ${selectedDept === dept ? "active" : ""}`}
            onClick={() => setSelectedDept(dept)}
          >
            {dept}
          </button>
        ))}
      </div>
    </header>
  );
}
