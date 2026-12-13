import { useState, useEffect } from "react";

function ViewTab({ singleItem, tab, setViewing }) {
  //Region, Form , CWEC, Customer

  const okHandler = () => {
    setViewing(false);
  };

  if (!singleItem) {
    return <div>Loading</div>;
  }
  return (
    tab=="Form" &&(
    <div className="popup-background">
      <div className="popup-card">
        <h2> Viewing TSEC: {singleItem.name}</h2>
        <table>
          <tr>
            <td className="f"> Name</td>
            <td>{singleItem.name}</td>
          </tr>
          <tr>
            <td className="f"> Build Version </td>
            <td>{singleItem.buildVersion}</td>
          </tr>
          <tr>
            <td className="f"> Status </td>
            <td>{singleItem.status}</td>
          </tr>
          <tr>
            <td className="f"> Warning Text </td>
            <td>{singleItem.warningText}</td>
          </tr>
          <tr>
            <td className="f"> Created On </td>
            <td>{singleItem.createdOn ? singleItem.createdOn : "-"}</td>
          </tr>
          <tr>
            <td className="f"> Last Updated on </td>
            <td>{singleItem.updatedOn ? singleItem.updatedOn : "-"}</td>
          </tr>
        </table>
        <button className="ok-btn" onClick={okHandler}>
          OK
        </button>
      </div>
    </div>)


        || tab=="Customer" &&(
    <div className="popup-background">
      <div className="popup-card">
        <h2> Viewing Customer: {singleItem.name}</h2>
        <table>
          <tr>
            <td className="f"> Customer Name</td>
            <td>{singleItem.name}</td>
          </tr>
          <tr>
            <td className="f"> Contact Number </td>
            <td>{singleItem.contactNumber}</td>
          </tr>
          <tr>
            <td className="f"> Country </td>
            <td>{singleItem.country}</td>
          </tr>
          <tr>
            <td className="f"> City </td>
            <td>{singleItem.city}</td>
          </tr>
          <tr>
            <td className="f"> Zipcode </td>
            <td>{singleItem.zipCode}</td>
          </tr>
        </table>
        <button className="ok-btn" onClick={okHandler}>
          OK
        </button>
      </div>
    </div>)























  //end of return statement
  );
}

export default ViewTab;
