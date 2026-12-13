//.items.Type= definitionType, Description: description, trackedWhere
import { useState } from "react";
import Actions from "./Actions.jsx"
function CwecRow({ singleItem, tab }) {
    return (
        <tr>
            <td>{singleItem.definitionType}</td>
            <td>{singleItem.description}</td>
            <td >{singleItem.trackedWhere}</td>
            <td><Actions singleItem={singleItem} tab={tab}/></td>
        </tr>
    );
}
export default CwecRow;
