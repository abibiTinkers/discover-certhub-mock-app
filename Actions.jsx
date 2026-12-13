//import {useNavigate} from 'react-router-dom'
import  EditTab from "./EditTab.jsx";
import DelTab from "./DelTab.jsx";
import ViewTab from "./ViewTab.jsx";
import {useState } from "react";

function Actions({singleItem, tab}){
    
    const [isEditing,setEditing]=useState(false)
    const [isViewing,setViewing]=useState(false)
    const [isDeleting,setDeleting]=useState(false)

    const editHandler=()=>{
        //sessionStorage.setItem('editItem', JSON.stringify(singleItem))
         setEditing(true)
    }

    const viewHandler=()=>{
        //navigate('./view-tab-route',  { state: { singleItem } })
        setViewing(true)
    }
    const delHandler=()=>{
        setDeleting(true)
        //navigate('/del-tab-route',{ state: { singleItem } })
    }
    return (<div className="button-div">
        {!(tab.trim().toUpperCase()=="CWEC") && <button className="view-btn" onClick={viewHandler}>👁</button>}
        <button className="edit-btn" onClick={editHandler}>✎</button>
        <button className="del-btn" onClick={delHandler}>🗑</button>
        {
            isViewing && tab!="CWEC" && <ViewTab singleItem={singleItem} tab={tab} setViewing={setViewing}/>
        }
        {
            isEditing && <EditTab singleItem={singleItem} tab={tab} setEditing={setEditing}/>
        }
        {
            isDeleting && <DelTab singleItem={singleItem} tab={tab} setDeleting={setDeleting}/>
        }

    </div>)
}
export default Actions;