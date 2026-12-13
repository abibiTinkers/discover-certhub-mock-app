import { useState, useEffect, useRef } from "react";
function ColumnFilter({ trigger, refresh, parameter, data, setData, tab, GlobalFilters, setGlobalFilters }) {
  
  const popupRef=useRef(null)
  const iconRef=useRef(null)
  const [count, setCount] = useState(0);
  const [originalData, setOriginalData] = useState([]); // no need to use seperate usestate variables for string copies of array or likewise
  //deal with next 4
  const [search, setSearch] = useState("");
  const [popup, setPopup] = useState({ visible: false, x: 0, y: 0 });
  const placeholderText = "Search " + parameter;
//  const [isOpen, setIsOpen]=useState(false)
  useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      (popupRef.current && popupRef.current.contains(event.target)) ||
      (iconRef.current && iconRef.current.contains(event.target))
    ) {
      return;
    }
    hidePopup();
  };

  if (popup.visible) {
    document.addEventListener("pointerdown", handleClickOutside);
  }
  return () => document.removeEventListener("pointerdown", handleClickOutside);
}, [popup.visible]);
  

  const showPopup = (e) => {
    if(popup.visible){
      hidePopup()
    }else{
    setPopup({ visible: true, x: e.clientX, y: e.clientY });
    }
  };
  const hidePopup = (e) => {
    setPopup({ visible: false, x: 0, y: 0 });
  };

  useEffect(() => {
    if (data && data.length > 0 && originalData.length == 0)
      setOriginalData(data);
  }, [trigger, data]);

  const arrangeAscending = () => {
    
    if (
      parameter == "name" ||
      parameter == "region_name" ||
      parameter == "customer_name"
    ) {
      setData([...data].sort((a, b) => a.name.localeCompare(b.name)));
    } else if (parameter == "version") {
      setData(
        [...data].sort((a, b) => a.buildVersion.localeCompare(b.buildVersion)),
      );
    } else if (parameter == "status") {
      setData([...data].sort((a, b) => a.status.localeCompare(b.status)));
    } else if (parameter == "warning") {
      setData(
        [...data].sort((a, b) => a.warningText.localeCompare(b.warningText)),
      );
    } else if (parameter == "countries") {
      setData([...data].sort((a, b) => a.countries < b.countries));
    } else if (parameter == "pd_team_members") {
      setData([...data].sort((a, b) => a.pdMembers < b.pdMembers));
    } else if (parameter == "created_by") {
      setData(
        [...data].sort((a, b) =>
          a.createdByName.localeCompare(b.createdByName),
        ),
      );
    } else if (parameter == "contact_number") {
      setData([...data].sort((a, b) => a.contactNumber < b.contactNumber));
    } else if (parameter == "country") {
      setData([...data].sort((a, b) => a.country.localeCompare(b.country)));
    } else if (parameter == "city") {
      setData([...data].sort((a, b) => a.city.localeCompare(b.city)));
    } else if (parameter == "zipcode") {
      setData([...data].sort((a, b) => a.zipcode < b.zipcode));
    } else if (parameter == "type") {
      setData(
        [...data].sort((a, b) =>
          a.definitionType.localeCompare(b.definitionType),
        ),
      );
    } else if (parameter == "description") {
      setData(
        [...data].sort((a, b) => a.description.localeCompare(b.description)),
      );
    } else if (parameter == "tracked_where") {
      setData(
        [...data].sort((a, b) => a.trackedWhere.localeCompare(b.trackedWhere)),
      );
    }
  };
  const arrangeDescending = () => {
    
    if (
      parameter == "name" ||
      parameter == "region_name" ||
      parameter == "customer_name"
    ) {
      setData([...data].sort((b, a) => a.name.localeCompare(b.name)));
    } else if (parameter == "version") {
      setData(
        [...data].sort((b, a) => a.buildVersion.localeCompare(b.buildVersion)),
      );
    } else if (parameter == "status") {
      setData([...data].sort((b, a) => a.status.localeCompare(b.status)));
    } else if (parameter == "warning") {
      setData(
        [...data].sort((b, a) => a.warningText.localeCompare(b.warningText)),
      );
    } else if (parameter == "countries") {
      setData([...data].sort((b, a) => a.countries < b.countries));
    } else if (parameter == "pd_team_members") {
      setData([...data].sort((b, a) => a.pdMembers < b.pdMembers));
    } else if (parameter == "created_by") {
      setData(
        [...data].sort((b, a) =>
          a.createdByName.localeCompare(b.createdByName),
        ),
      );
    } else if (parameter == "contact_number") {
      setData([...data].sort((b, a) => a.contactNumber < b.contactNumber));
    } else if (parameter == "country") {
      setData([...data].sort((b, a) => a.country.localeCompare(b.country)));
    } else if (parameter == "city") {
      setData([...data].sort((b, a) => a.city.localeCompare(b.city)));
    } else if (parameter == "zipcode") {
      setData([...data].sort((b, a) => a.zipcode < b.zipcode));
    } else if (parameter == "type") {
      setData(
        [...data].sort((b, a) =>
          a.definitionType.localeCompare(b.definitionType),
        ),
      );
    } else if (parameter == "description") {
      setData(
        [...data].sort((b, a) => a.description.localeCompare(b.description)),
      );
    } else if (parameter == "tracked_where") {
      setData(
        [...data].sort((b, a) => a.trackedWhere.localeCompare(b.trackedWhere)),
      );
    }
  };

  //work on below
  const changeSearch = (event) => {
    setSearch(event.target.value);
  };

  const updateCount = () => {
    let newCount = (count + 1) % 3;

    if (newCount == 1) {
      arrangeAscending();
    } else if (newCount == 2) {
      arrangeDescending();
    } else {
      //not working why
      setData(originalData);
      
    }
    setCount(newCount);
  };

  const clearButtonHandler = (event) => {
    setSearch("");
    hidePopup();
  };

  async function getFormTabNameBased() {
    const payload={GlobalFilters:GlobalFilters, pageNumber:1, pageSize:50, searchTerm: null}
    try {
      const response = await fetch(
        "https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/tsec/get-all",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload)
        },
      );

      if (!response.ok) {
        throw new Error(`Error! Error Status: ${response.status}`);
      }
      const discoverData = await response.json();
      
      setData(discoverData.data);
      if(count==1){arrangeAscending()}
      else if(count==2){arrangeDescending()}
      
    } catch (err) {
      console.log(err.message);
    }
  }
  const searchButtonHandler = (event) => {
    if (tab == "Form") {
      if (parameter == "name") {
        setGlobalFilters({...GlobalFilters, name:search})
      }
      if (parameter == "version") {
        setGlobalFilters({...GlobalFilters, buildVersion:search})
      }
      if (parameter == "status") {
        setGlobalFilters({...GlobalFilters, status:search})
      }
      if (parameter == "warning") {
        setGlobalFilters({...GlobalFilters, warningText:search})
      }
      getFormTabNameBased()
    }

    if (tab == "Customer") {
      if (parameter == "customer_name") {
      }
      if (parameter == "created_by") {
      }
      if (parameter == "contact_number") {
      }
      if (parameter == "country") {
      }
      if (parameter == "city") {
      }
      if (parameter == "zipcode") {
      }
    }
  };

    return (
    <div className="outer">
      {/* Sort Double-Arrow Icon */}
      <button
        type="button"
        className="th-icon-btn"
        onClick={updateCount}
        aria-label={`Sort by ${parameter}`}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Top Arrow: highlights blue when count === 1 (Ascending) */}
          <path
            d="M7 9l5-5 5 5"
            stroke={count === 1 ? "#313c97" : "#6b7280"}
          />
          {/* Bottom Arrow: highlights blue when count === 2 (Descending) */}
          <path
            d="M7 15l5 5 5-5"
            stroke={count === 2 ? "#313c97" : "#6b7280"}
          />
        </svg>
      </button>

      {/* Magnifying Glass Icon */}
      {tab !== "CWEC" && (
        <>
          <button
            type="button"
            className="th-icon-btn"
            ref={iconRef}
            onClick={(event) => showPopup(event)}
            aria-label={`Search ${parameter}`}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke={search ? "#313c97" : "#6b7280"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button>

          {popup.visible && (
        <div onBlur={()=>hidePopup() } className="popup" tabIndex={0} ref={popupRef} style={{ top: popup.y + 10, left: popup.x }}>
          <input
            placeholder={placeholderText}
            value={search}
            onChange={(event) => changeSearch(event)}
          />
          <button
            className="creation-cancel-btn"
            onClick={(event) => clearButtonHandler(event)}
          >
            Clear
          </button>
          <button className="save-btn" onClick={() => searchButtonHandler()}>
            Search
          </button>
        </div>
      )}</>
      )}
        
    </div>
  );

}
export default ColumnFilter;
