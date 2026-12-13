import React, { useState, useEffect } from "react";

function ViewRegionTab({ setViewVisible, singleItem }) {
  //const token=import.meta.env.VITE_DISCOVER_TOKEN
  const [name, setName] = useState(singleItem?.name || "");
    //const [countries, setCountries]=useState("")
  const [countryString, setCountryString] = useState("");
  useEffect(() => {
    let ca = "";
    singleItem.countries.forEach((item, index) => ca+=item.countryName+", ");
    setCountryString(ca.slice(0,-2));
    console.log("country arry by me", ca);
  }, []);

  const [pdMembersString, setPdMembersString]=useState("")

  //const [pdMembers, setPdMembers] = useState("")
  useEffect(() => {
    let ca = "";
    console.log(singleItem.pdMembers)
    singleItem.pdMembers.forEach((item, index) => ca+=item+", ");//ca.push
    
    setPdMembersString(ca.slice(0,-2));
    console.log("country arry by me", ca);
  }, []);

  //console.log("just entered form creation tab")
  //console.log(singleItem.countries);
  //console.log("SI", singleItem);
  const closeTabHandler = () => {
    setViewVisible(false);
  };
  /*const addToArray = (event) => {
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
*/
  return (
    <div
      className="creation-card form-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="creation-card-header">
        <div ><b style={{paddingRight:"5px"}}>Region</b><span style={{color:"lightgrey", fontSize:"12px"}}>{singleItem.totalCountries} countries, {singleItem.totalPdMembers} PD Members</span></div>
        <button className="creation-card-close-btn" onClick={closeTabHandler}>
          x
        </button>
      </div>
      <div className="creation-tsec-name-field" style={{display:"flex"}}>
        <label style={{color:"lightgrey"}}>
          Region
          
        </label>

        <label>{name}
        </label>
      </div>
      <div className="creation-build-version-field">
        <label style={{color:"lightgrey"}}>
          Countries
          </label>
        <label>
            {countryString}
        </label>
      </div>


      <div className="creation-status-field">
        <label style={{color:"lightgrey"}}>
          PD Team Members
        </label>
        <label>
            {pdMembersString}
        </label>
        
      </div>

      <div className="creation-footer" style={{justifyContents: "right"}}>
        
        <button className="creation-add-btn" onClick={closeTabHandler}>OK</button>
      </div>
    </div>
  );
}

export default ViewRegionTab;
