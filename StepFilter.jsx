import { useState, useRef, useEffect } from "react";

// Define the fields for each tab type here
const TAB_FIELDS = {
  Customer: [
    { key: "name", label: "Name", placeholder: "Name" },
    { key: "createdBy", label: "Created By", placeholder: "Created By" },
    { key: "contactNumber", label: "Contact Number", placeholder: "Contact Number" },
    { key: "country", label: "Country", placeholder: "Country" },
    { key: "city", label: "City", placeholder: "City" },
    { key: "zipCode", label: "Zip Code", placeholder: "Zip Code" },
  ],
  Form: [
    { key: "name", label: "Form Name", placeholder: "Form Name" },
    { key: "buildVersion", label: "Build Version", placeholder: "Build Version" },
    { key: "status", label: "Status", placeholder: "Status" },
  ],
  CWEC: [
    { key: "definitionType", label: "Definition Type", placeholder: "Definition Type" },
    { key: "description", label: "Description", placeholder: "Description" },
    { key: "trackedWhere", label: "Tracked Where", placeholder: "Tracked Where" }
  ],
};

function StepFilter({ tab, setShowFilter, onApplyFilters }) {
  // True only when at least one input has non-empty text
  console.log("Entered stepfilter")
  const [filters, setFilters] = useState({});
  const hasInput = Object.values(filters).some((val) => String(val || "").trim() !== "");

  const wrapperRef = useRef(null);

  const cleanTab = String(tab || "").trim();
  const fields = TAB_FIELDS[cleanTab] || [];

  useEffect(() => {
    setFilters({});
  }, [cleanTab]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target) &&
        !event.target.closest(".icon-btn")
      ) {
        setShowFilter(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleClearAll = () => {
    setFilters({});
    if (onApplyFilters) onApplyFilters({});
  };

  const handleApply = () => {
    if (onApplyFilters) onApplyFilters(filters);
    setShowFilter(false);
  };

  if (fields.length === 0) return null;

  return (
    <div className="step-filter-wrapper" ref={wrapperRef} onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}>
      <div className="filter-popover-card">
        <div className="filter-fields-list">
          {fields.map((field) => (
            <div key={field.key} className="filter-row">
              <label className="filter-label">{field.label}</label>
              <input
                type="text"
                className="filter-input"
                placeholder={field.placeholder}
                value={filters[field.key] || ""}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="filter-footer">
          <button
            type="button"
            className="filter-clear-btn"
            disabled={!hasInput}
            onClick={handleClearAll}
          >
            Clear All
          </button>
          <button
            type="button"
            className={`filter-apply-btn ${hasInput ? "active-orange" : ""}`}
            disabled={!hasInput}
            onClick={handleApply}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}


export default StepFilter;
