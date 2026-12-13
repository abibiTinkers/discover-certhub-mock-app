import { useState, useEffect } from "react";
//import filter from "../assets/filter.png";
import StepFilter from "./StepFilter.jsx";
function FilterHeader({
  tab,
  setTab,
  form,
  setForm,
  search,
  setSearch,
  sort,
  setSort,
}) {
  const [showFilter, setShowFilter] = useState(false);
  const availableTabs = ["Region", "Form", "CWEC", "Customer"]; //main
  const availableForms = ["TSEC", "CPOF", "MPF"]; //form
  const availableCerts = ["E2E", "CPV", "MPV"]; //cwec
  const availableCustTypes = ["All Customers", "My Customers"];
  const [custType, setCustType] = useState("All Customers");

  const showHideFilter=()=>{
    if(showFilter){
    setShowFilter(false)
    }else{
      setShowFilter(true)
    }
  }
  const availableOpts = [
    "Definitions",
    "Waivers",
    "Clarifications and Exceptions",
  ]; //cwec
  const [cert, setCert] = useState("E2E");
  const [opt, setOpt] = useState("Definitions");

  const [showSuggestions, setShowSuggestions] = useState(false); //region

  const filteredSuggestions = availableForms.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase()),
  );
  //common
  const tabClickHandler = (event) => {
    setTab(event.target.value);
  };

  return (
    <div className="tab-filter-card">
      <div className="tab-card">
        {availableTabs.map((tabBtn) => (
          <button
            key={tabBtn}
            className={tabBtn == tab ? "clicked" : "unClicked"}
            value={tabBtn}
            onClick={(event) => tabClickHandler(event)}
          >
            {tabBtn}
          </button>
        ))}
      </div>
      <div className="filter-card">
        {(tab == "Form" && (
          <>
            <select
              className="dropdown"
              value={form}
              onChange={(event) => setForm(event.target.value)}
            >
              {availableForms.map((formItem, index) => (
                <option key={index} value={formItem}>
                  {formItem}
                </option>
              ))}
            </select>

            <div className="searchwrapper" style={{ position: "relative" }}>
              <input
                type="text"
                list="search-suggestions"
                placeholder="🔎︎ Search"
                onFocus={() => setShowSuggestions(true)}
                value={search}
                className="search-box"
                onChange={(event) => {
                  setSearch(event.target.value);
                  setShowSuggestions(true);
                }}
              />
              {showSuggestions && search && filteredSuggestions.length > 0 && (
                <ul className="suggestions-dropdown">
                  {filteredSuggestions.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => {
                        setSearch(item);
                        setShowSuggestions(false);
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div
              className="filter-anchor"
              style={{ position: "relative", display: "inline-block" }}
            >
              <button className="icon-btn" onClick={() => {console.log("FH check");showHideFilter()}}
                
                  type="button"

                >
                  <svg
                    xmlns="http://w3.org"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                    <line x1="10" y1="18" x2="14" y2="18" />
                  </svg>
                </button>

              {showFilter && (
                <StepFilter tab={tab} setShowFilter={setShowFilter} />
              )}
            </div>
          </>
        )) ||
          (tab == "Region" && (
            <div className="searchwrapper" style={{ position: "relative" }}>
              <input
                type="text"
                list="search-suggestions"
                placeholder="🔎︎ Search"
                onFocus={() => setShowSuggestions(true)}
                value={search}
                className="search-box"
                onChange={(event) => {
                  setSearch(event.target.value);
                  setShowSuggestions(true);
                }}
              />
              {showSuggestions && search && filteredSuggestions.length > 0 && (
                <ul className="suggestions-dropdown">
                  {filteredSuggestions.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => {
                        setSearch(item);
                        setShowSuggestions(false);
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )) ||
          (tab == "CWEC" && (
            <>
              <select
                value={cert}
                onChange={(event) => setCert(event.target.value)}
              >
                {availableCerts.map((certItem, index) => (
                  <option key={index} value={certItem}>
                    {certItem}
                  </option>
                ))}
              </select>
              <select
                value={opt}
                onChange={(event) => setOpt(event.target.value)}
              >
                {availableOpts.map((optItem, index) => (
                  <option key={index} value={optItem}>
                    {optItem}
                  </option>
                ))}
              </select>

              <div className="searchwrapper" style={{ position: "relative" }}>
                <input
                  type="text"
                  list="search-suggestions"
                  placeholder="🔎︎ Search"
                  onFocus={() => setShowSuggestions(true)}
                  value={search}
                  className="search-box"
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setShowSuggestions(true);
                  }}
                />
                {showSuggestions &&
                  search &&
                  filteredSuggestions.length > 0 && (
                    <ul className="suggestions-dropdown">
                      {filteredSuggestions.map((item, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            setSearch(item);
                            setShowSuggestions(false);
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
              <button className="icon-btn filter-anchor" onClick={() => setShowFilter(true)}
                  type="button"
                >
                  <svg
                    xmlns="http://w3.org"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                    <line x1="10" y1="18" x2="14" y2="18" />
                  </svg>
                </button>
              
            </>
          )) ||
          (tab == "Customer" && (
            <>
              <select
                value={custType}
                onChange={(event) => setCustType(event.target.value)}
              >
                {availableCustTypes.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <div className="searchwrapper" style={{ position: "relative" }}>
                <input
                  type="text"
                  className="search-box"
                  list="search-suggestions"
                  placeholder="🔎︎ Search"
                  onFocus={() => setShowSuggestions(true)}
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setShowSuggestions(true);
                  }}
                />
                {showSuggestions &&
                  search &&
                  filteredSuggestions.length > 0 && (
                    <ul className="suggestions-dropdown">
                      {filteredSuggestions.map((item, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            setSearch(item);
                            setShowSuggestions(false);
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
              <button className="icon-btn filter-anchor" onClick={() => setShowFilter(true)}
                
                  type="button"
                  
                  aria-label="Filter"
                >
                  <svg
                    xmlns="http://w3.org"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                    <line x1="10" y1="18" x2="14" y2="18" />
                  </svg>
                </button>
            </>
          ))}
        
      </div>
    </div>
  );
}
export default FilterHeader;
