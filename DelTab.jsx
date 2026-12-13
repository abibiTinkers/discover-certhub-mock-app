import {useState} from "react"
function DelTab({singleItem, tab, setDeleting}){
    //Form, Region, CWEC, Customer
    
    const token=import.meta.env.VITE_DISCOVER_TOKEN
    const [deleted, setDeleted]=useState("")
    
    const renderDeletionMessage=()=>{
        if(deleted=="") return ""
        if(deleted=="True") return  <div style={{color:"red",fontSize:"12px", display:"block"}}>Deletion successful!</div>
        else {return <div style={{color:"red",fontSize:"12px",  display:"block"}}>Deletion unsuccessful!</div>}
 
    }
    const closeTabHandler=()=>{
        setDeleting(false)
    }
    const delHandler=()=>{
        let url=""
        //if(tab=="Form"){
            url=`https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/tsec/delete?TSECId=${singleItem.id}`
        /*}
        else if (tab=="Region"){
            url=
        }*/
        async function deleteDiscoverData() {
            try {
                const response = await fetch(
                    url,{
                        method:'DELETE',
                        headers:{
                            'Authorization':`Bearer ${token}`,
                            'Content-Type':'application/json'
                        }
                    }
                );
                if (!response.ok) {
                    throw new Error(`Error! Error Status: ${response.status}`);
                }
                const isDeleted = await response.json();
                
                if(!isDeleted){
                    setDeleted("False") 
                }
                else{
                    setDeleted("True")  
                }
            } catch (err) {
                console.log(err.message);
            }
        }
        deleteDiscoverData();
        setTimeout(()=>{
            closeTabHandler();
        },2000)  
    } 
    return (<div className="popup-background">
      <div className="popup-card">
        <div className="creation-card-header">
            <div>Confirm Form Deletion</div>
            <button className="creation-card-close-btn" onClick={closeTabHandler}>x</button>
        </div>
        
        <div>Are you sure to delete <span style={{fontWeight:"bold"}}>{tab.trim()=="CWEC"?singleItem.definitionType:singleItem.name}</span>? This action cannot be undone</div>

        <div className="creation-footer">
            <button className="creation-cancel-btn" onClick={closeTabHandler}>Cancel</button>
            <button className="creation-add-btn" onClick={delHandler}>Delete</button>
            {   renderDeletionMessage()
                }
        </div>
      </div>  </div>
    );
}



export default DelTab