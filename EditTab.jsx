import { useState } from "react";
function EditTab({ singleItem, tab, setEditing }) {
  const [name, setName] = useState(singleItem.name);
  const [version, setVersion] = useState(singleItem.buildVersion);
  const [status, setStatus] = useState(singleItem.status);
  const [warning, setWarning] = useState(singleItem.warningText);
  const oldName = singleItem.name;
  const oldVersion = singleItem.buildVersion;
  const oldStatus = singleItem.status;
  const oldWarning = singleItem.warningText;
  const createdBy = singleItem.createdBy;
  const createdOn = singleItem.createdOn;
  const id = singleItem.id;
  const availableDTs=["Definitions", "Waivers", "Clarifications and Exceptions"]
  const [definitionType, setDefinitionType]=useState(singleItem.definitionType)
  const [description, setDescription]=useState(singleItem.description)
  const [trackedWhere, setTrackedWhere]=useState(singleItem.trackedWhere)
  const [contactNumber, setContactNumber]=useState(singleItem.contactNumber)
  const [country, setCountry]=useState(singleItem.country)
  const [city, setCity]=useState(singleItem.city)
  const [zipCode, setZipCode]=useState(singleItem.zipCode)
    console.log("si", singleItem)
    console.log("si.coun", singleItem.country)
  class UpdateTSECRequest {
    constructor(TSECid, TSECname, TSECversion, TSECstatus, TSECwarning) {
      this.name = TSECname;
      this.buildVersion = TSECversion;
      this.status = TSECstatus;
      this.warningText = TSECwarning;
      this.createdBy = createdBy;
      this.createdOn = createdOn;
      this.TsecId = id;
    }
  }
  const closeTabHandler = () => {
    setEditing(false);
  };

  const saveHandler = () => {
    console.log("inside save changes handler");
    if (!name || !version || !status) {
      window.alert("Enter all fields!");
    } else if (
      oldName == name &&
      oldVersion == version &&
      oldStatus == status
    ) {
      window.alert("No change has been made!");
    } else {
      const token = import.meta.env.VITE_DISCOVER_TOKEN;

      const updateObject = new UpdateTSECRequest(
        id,
        name,
        version,
        status,
        warning,
      );
      console.log("updatetsec request ", JSON.stringify(updateObject));
      async function updateData(updateObject) {
        console.log(
          "tsecobjectforupdationsindefun ",
          JSON.stringify(updateObject),
        );
        try {
          console.log("entered try block");
          const response = await fetch(
            `https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/tsec/update`,
            {
              method: "POST", //post
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify(updateObject),
            },
          );
          console.log("b4 checking response");
          const discoverData = await response.json();
          console.log("dd", discoverData);
          if (!response.ok) {
            throw new Error(`Error! Error Status: ${response.status}`);
          }
          //const discoverData = await response.json();
          //console.log("dd", discoverData)

          if (!discoverData) {
            throw new Error("discover data is null");
          } else {
            refresh(trigger + 1);
            closeTabHandler();
          }
        } catch (err) {
          console.log(err.message);
        }
      }
      updateData(updateObject);
      closeTabHandler();
    } //end of else
  }; //end of savehandler

  return (
    <div className="popup-background">{
      tab=="Form" &&(
      <div className="popup-card">
        <h2> Editing TSEC: {singleItem.name}</h2>
        <table>
          <thead></thead>
          <tbody>
            <tr>
              <td className="f"> Name</td>
              <td>
                <input
                  value={name}
                  onChange={() => setName(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> Build Version </td>
              <td>
                <input
                  value={version}
                  onChange={() => setVersion(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> Status </td>
              <td>
                <input
                  value={status}
                  onChange={() => setStatus(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> Warning Text </td>
              <td>
                <input
                  value={warning}
                  onChange={() => setWarning(event.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button className="creation-cancel-btn" onClick={closeTabHandler}>
            Cancel
          </button>
          <button className="save-btn" onClick={saveHandler}>
            Save Changes
          </button>
        </div>
      </div>
      )
      || 
      
      
      
      
      tab=="CWEC" &&(
      <div className="popup-card">
        <h2> Edit Definition</h2>
        <table>
          <thead></thead>
          <tbody>
            <tr>
              <td className="f"> Definition Type</td>
              <td>
                <select value={definitionType} onChange={(event)=>setDefinitionType(event.target.value)}>
                    {availableDTs.map((formItem, index)=>
                        <option key={index} value={formItem}>
                            {formItem}
                        </option>
                    )}
                </select>
              </td>
            </tr>
            <tr>
              <td className="f"> Description </td>
              <td>
                <textarea
                rows={4}
                cols={40}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> Tracked Where </td>
              <td>
                <textarea
                  value={status}
                  rows={4}
                  cols={40}
                  onChange={(event) => setStatus(event.target.value)}
                />
              </td>
            </tr>
            
          </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button className="creation-cancel-btn" onClick={closeTabHandler}>
            Cancel
          </button>
          <button className="save-btn" onClick={closeTabHandler}>
            Update
          </button>
        </div>
      </div>
      )
      || 
      
      
      
      
      
      
      
      tab=="Customer" &&(
      <div className="popup-card">
        <h2> Edit Customer</h2>
        <table>
          <thead></thead>
          <tbody>
            <tr>
              <td className="f">Customer Name</td>
              <td>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> Contact Number </td>
              <td>
                <input
                  value={contactNumber}
                  onChange={(event) => setcontactNumber(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> country </td>
              <td>
                <input
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> City </td>
              <td>
                <input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="f"> Zipcode </td>
              <td>
                <input
                  value={zipCode}
                  onChange={(event) => setZipCode(event.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button className="creation-cancel-btn" onClick={closeTabHandler}>
            Cancel
          </button>
          <button className="save-btn" onClick={saveHandler}>
            Update
          </button>
        </div>
      </div>
      )
      
      }
    </div>
  );
}

export default EditTab;
