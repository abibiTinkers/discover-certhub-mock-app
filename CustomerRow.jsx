import { useState } from "react";
import Actions from "./Actions.jsx"
function CustomerRow({ singleItem, tab }) {
    console.log("si", JSON.stringify(singleItem))
    // .items.name, createdByName, contactNumber, country, city, zipcode
    return (
        <tr>
            <td>{singleItem.name}</td>
            <td>{singleItem.createdByName}</td>
            <td >{singleItem.contactNumber}</td>
            
            <td >{singleItem.country}</td>
            <td >{singleItem.city}</td>
            <td >{singleItem.zipCode}</td>
            <td><Actions singleItem={singleItem} tab={tab}/></td>
        </tr>
    );
}
export default CustomerRow;
