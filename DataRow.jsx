import { useState } from "react";
import Actions from "./Actions.jsx"
function DataRow({ singleItem, tab }) {
    //console.log(Object.keys((singleItem)))
    let warningText= singleItem.warningText
    if(warningText && warningText.length>0){
        warningText=warningText.length>28?warningText.slice(0,24)+"...":warningText
    }else{
        warningText="-"
    }
    return (
        <tr>
            <td>{singleItem.name ||"N/A"}</td>
            <td>{singleItem.buildVersion ||"N/A"}</td>
            <td ><div className={singleItem.status=="active"?"active-tab":"inactive-tab"}><b>{singleItem.status.charAt(0).toUpperCase() + singleItem.status.slice(1).toLowerCase()}</b></div></td>
            <td><div>{ 

                warningText

            }</div></td>
            <td><Actions singleItem={singleItem} tab={tab}/></td>
        </tr>
    );
}
export default DataRow;
