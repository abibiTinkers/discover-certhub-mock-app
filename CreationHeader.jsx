import React from "react";
import { useState } from "react";
import FormCreationTab from "./FormCreationTab.jsx";

function CreationHeader({ trigger, refresh, tab, form}) {
  const [isFormVisible, setFormVisible] = useState(false);
  const closeTabHandler=()=>{
        setFormVisible(false)
    }
  return (
    <div className="creation-header">
      <div className="left-creation-header">Management</div>
      <div className="right-creation-header">
        {(tab=="CWEC" && <button className="creation-cancel-btn" onClick={closeTabHandler}>Download</button>)}
        <button
          className="create-form-btn"
          onClick={() => setFormVisible(true)}
        >
          {tab=="Form" && "+ Create Form   " || tab=="Region" && "+ Add Region   " || tab=="CWEC" && "+ Create CWEC      " || tab=="Customer" && "+ Add Customer     "}
        </button>
        {isFormVisible && (
          <div className="modal-overlay" onClick={() => setFormVisible(false)}>
            <FormCreationTab setFormVisible={setFormVisible} tab={tab} form={form}/>
            
          </div>
        )}
      </div>
    </div>
  );
}
export default CreationHeader;
