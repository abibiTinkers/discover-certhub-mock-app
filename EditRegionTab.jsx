import React, { useState, useEffect } from "react";

function EditRegionTab({ setEditVisible, singleItem }) {
  //const token=import.meta.env.VITE_DISCOVER_TOKEN
  const [name, setName] = useState(singleItem?.name || "");
    const [countries, setCountries]=useState("")
  const [countryArray, setCountryArray] = useState([]);
  useEffect(() => {
    let ca = [];
    singleItem.countries.forEach((item, index) => ca.push(item.countryName));
    setCountryArray(ca);
    console.log("country arry by me", ca);
  }, []);

  const [pdMembersArray, setPdMembersArray]=useState([])

  const [pdMembers, setPdMembers] = useState("");
  useEffect(() => {
    let ca = [];
    //singleItem.pdMembers.forEach((item, index) => console.log("item",item));//ca.push
    setPdMembersArray(singleItem.pdMembers);
    console.log("country arry by me", ca);
  }, []);

  //console.log("just entered form creation tab")
  console.log(singleItem.countries);
  console.log("SI", singleItem);
  const closeTabHandler = () => {
    setEditVisible(false);
  };
  const addToArray = (event) => {
    if (event.key == "Enter") {
      setCountryArray([...countryArray, event.target.value]);
      event.target.value = "";
    }
  };
  const addToPDArray = (event) => {
    if (event.key == "Enter") {
      setPdMembersArray([...pdMembersArray, event.target.value]);
      event.target.value = "";
    }
  };
  const removeFromArray = (NRcountry) => {
    console.log("button clicked an dremove from arraycalled");

    let finalArr = countryArray.filter((caItem) => caItem != NRcountry);
    setCountryArray(finalArr);
    console.log(countryArray);
  };
  const removeFromPDArray = (NRpdMember) => {
    console.log("button clicked an dremove from PD arraycalled");

    let finalArr = pdMembersArray.filter((pdItem) => pdItem != NRpdMember);
    setPdMembersArray(finalArr);
    console.log(pdMembersArray);
  };
  //name, countries, pdMembers

  return (
    <div
      className="creation-card form-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="creation-card-header">
        <div>Edit Region</div>
        <button className="creation-card-close-btn" onClick={closeTabHandler}>
          x
        </button>
      </div>
      <div className="creation-tsec-name-field">
        <label>
          Region Name
          {!name && <span style={{ color: "red" }}>*</span>}
        </label>

        <input
          type="text"
          onChange={(event) => setName(event.target.value)}
          value={name}
        />
      </div>
      <div className="creation-build-version-field">
        <label>
          Countries
          {countryArray.length == 0 && <span style={{ color: "red" }}>*</span>}
        </label>

        <div style={{ border: "0.5px", display: "flex", flexWrap: "wrap" }}>
          {countryArray.map((country, index) => (
            <React.Fragment key={index}>
              <div style={{ backgroundColor: "lightgrey" }}>
                <span>{country}</span>
                <button onClick={() => removeFromArray(country)}>x</button>
              </div>
            </React.Fragment>
          ))}
          <input
            type="text"
            onChange={(event) => setCountries(event.target.value)}
            placeholder="Enter new country"
            style={{ border: "none", outline: "none" }}
            onKeyDown={(event) => addToArray(event)}
          />
        </div>
      </div>


      <div className="creation-status-field">
        <label>
          PD Members
          {pdMembersArray.length==0 && <span style={{ color: "red" }}>*</span>}
        </label>
        
        <div style={{ border: "0.5px", display: "flex", flexWrap: "wrap" }}>
          {
          pdMembersArray.map((pdMember, index) => (
            <React.Fragment key={index}>
              <div style={{ backgroundColor: "lightgrey" }}>
                <span>{pdMember}</span>
                <button onClick={() => removeFromPDArray(pdMember)}>x</button>
              </div>
            </React.Fragment>
          ))
          }
          <input
            type="text"
            onChange={(event) => setPdMembers(event.target.value)}
            placeholder="Enter new pd member"
            style={{ border: "none", outline: "none" }}
            onKeyDown={(event) => addToPDArray(event)}
          />
        </div>
        
      </div>



      <div className="creation-footer">
        <button className="creation-cancel-btn" onClick={closeTabHandler}>
          Cancel
        </button>
        <button className="creation-add-btn" onClick={closeTabHandler}>Add</button>
      </div>
    </div>
  );
}

export default EditRegionTab;
