import React, { useState, useEffect } from "react";

function DeleteRegionTab({ setDeleteVisible, singleItem }) {

    const closeTabHandler = () => {
    setDeleteVisible(false);
  };
  return (
    <div
      className="creation-card form-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="creation-card-header">
        <div>Confirm Region Deletion</div>
        <hr/>
        <button className="creation-card-close-btn" onClick={closeTabHandler}>
          x
        </button>
      </div>
      <div className="creation-tsec-name-field">
        <label>
          Are you sure you want to delete this region <b>"{singleItem.name}"</b>?
          
        </label>
        </div>



      <div className="creation-footer" style={{justifyContent: "flex-end", gap:"12px"}}>
        <button className="creation-cancel-btn" onClick={closeTabHandler}>
          Cancel
        </button>
        <button className="creation-add-btn" onClick={closeTabHandler}>Delete</button>
      </div>
    </div>
  );
}

export default DeleteRegionTab;
