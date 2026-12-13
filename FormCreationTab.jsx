import {useState} from 'react'

function FormCreationTab({setFormVisible, tab, form}){
    const token=import.meta.env.VITE_DISCOVER_TOKEN
    console.log("just entered form creation tab")

    
    const [name, setName]=useState("")//form, region
    const [version, setVersion]=useState("")//form
    const [status, setStatus]=useState("")//form
    const [err, setErr]=useState(false)//form
    const [warningText, setWarningText]=useState("")
    let availableCountries=["india", "china", "america", "japan", "braxil", "sa"]
    const [countriesArray, setCountriesArray]=useState([])//region
    const [definitionType, setDefinitionType]=useState("")//cwec
    const [description, setDescription]=useState("")//cwec
    const [trackedWhere, setTrackedWhere]=useState("")//cwec
const [customerName, setCustomerName]=useState("")//customer
    const [contactNumber, setContactNumber]=useState("")
    const [contactAddress, setContactAddress]=useState("")
    const [city, setCity]=useState("")
    const [zipcode, setZipcode]=useState("")
    const [notes, setNotes]=useState("")

    //common

    const closeTabHandler=()=>{
        setFormVisible(false)
    }
    //tab=form
    class TSECRequest
    {
        constructor(TSECname, TSECversion, TSECstatus){
            this.name=TSECname
            this.buildVersion=TSECversion
            this.status=TSECstatus
            this.warningText=""
            this.createdBy="cj"
            this.createdOn=new Date()
            console.log("created tsec request inside constr")
        }
    }
    const addHandler=()=>{
        console.log("inside add handler")
        if(!name || !version || !status){

            window.alert("Enter all fields!")
        }
        else{
            const newTSECobject=new TSECRequest(name, version, status)
            console.log("going to check if preent alrdy")
        

        async function checkDiscoverData() {
            console.log("inside check fn")
            try {

                const response = await fetch(
                    `https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/tsec/checkPresence?tsecName=${name}`,{
                        method:'POST',
                        headers:{
                            'Authorization':`Bearer ${token}`,
                            'Content-Type':'application/json'
                        }
                    }
                );
                if (!response.ok) {
                    throw new Error(`Error! Error Status: ${response.status}`);
                }
                const discoverData = await response.json();
                
                if(!discoverData){
                    //create
                    console.log("calling post fn")
                    postDiscoverData(newTSECobject)
                    setErr(false)
                }
                else{
                    console.log("data already present",discoverData)
                    console.log("not callinpost since dd alreayd present")
                    setErr(true)
                }
                refresh(trigger+1)
            } catch (err) {
                console.log(err.message);
            }
        }
        checkDiscoverData();
        
    

        }//end of else
    }//end of add handler
    async function postDiscoverData(newTSECobject){
        try {
            
            console.log("entered post fn")

                const response = await fetch(
                    `https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/tsec/create`,{
                        method:'POST',
                        headers:{
                            'Authorization':`Bearer ${token}`,
                            'Content-Type':'application/json'
                        },
                        body:JSON.stringify(newTSECobject)
                    }
                );
                if (!response.ok) {
                    throw new Error(`Post Error! Error Status: ${response.status}`);
                }
                const postResponse = await response.json();
                
                closeTabHandler();
                
            } catch (err) {
                console.log(err.message);
            }
    }//tab=form functionality ends
    let placeholderText=""
    if(form=="TSEC"){
        placeholderText="Enter TSEC Name"
    }else if(form=="CPOF"){
        placeholderText="Enter CPOF Name"
    }
    else if(form=="MPF"){
        placeholderText="Enter MPF Name"
    }
    return (tab=="Form" && (
      <div className="creation-card form-modal" onClick={(e)=>e.stopPropagation()} >
        <div className="creation-card-header">
            <div>{"Create New "+form}</div>
            <button className="creation-card-close-btn" onClick={closeTabHandler}>x</button>
        </div>
        <div className="creation-tsec-name-field">
            <label>{form=="TSEC" && form+" Name" || form=="CPOF" && form+" Name" || form=="MPF" && form+ " Name"}
                { !name &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" value={name} onChange={(event)=>setName(event.target.value)} placeholder={placeholderText}/>
            
        </div>
        <div className="creation-build-version-field">
            <label>Build Version
                { !version &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setVersion(event.target.value)} placeholder="Enter Build Version"/>
        </div>
        <div className="creation-status-field">
            <label>Status

                { !status &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setStatus(event.target.value)} placeholder="Select Status"/>
        </div>{ status=="active" &&
        <div className="creation-status-field">
            <label>Warning Text

                { !warningText &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setWarningText(event.target.value)} placeholder="Enter warning Text"/>
        </div>}
        <div className="creation-footer">
            <button className="creation-cancel-btn" onClick={closeTabHandler}>Cancel</button>
            <button className="creation-add-btn" onClick={addHandler}>Add</button>
        </div>
      </div>  )
      || 
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      tab=="Region" && (
      <div className="creation-card form-modal" onClick={(e)=>e.stopPropagation()} >
        <div className="creation-card-header">
            <div>Create New Region</div>
            <button className="creation-card-close-btn" onClick={closeTabHandler}>x</button>
        </div>
        <div className="creation-tsec-name-field">
            <label>Region Name
                { !name &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setName(event.target.value)} placeholder="Enter Region Name"/>
            
        </div>
        <div className="creation-build-version-field">
            <label>Countries
                { countriesArray.length==0 &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <select onChange={(event)=>setCountriesArray([...countriesArray, event.target.value])}>
                    {availableCountries.map((countryItem, index)=>
                        <option key={index} value={countryItem}>
                            {countryItem}
                        </option>
                    )}
                </select>
        </div>
        
        <div className="creation-footer">
            <button className="creation-cancel-btn" onClick={closeTabHandler}>Cancel</button>
            <button className="creation-add-btn" onClick={closeTabHandler}>Add</button>
        </div>
      </div>  ) ||
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      tab=="CWEC" && (
      <div className="creation-card form-modal" onClick={(e)=>e.stopPropagation()} >
        <div className="creation-card-header">
            <div>Create New CWEC</div>
            <button className="creation-card-close-btn" onClick={closeTabHandler}>x</button>
        </div>
        <div className="creation-tsec-name-field">
            <label>Definition Type
                { !definitionType &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setDefinitionType(event.target.value)} placeholder="Enter Definition Type"/>
            
        </div>
        <div className="creation-build-version-field">
            <label>Description
                { !description &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <textarea type="text" onChange={(event)=>setDescription(event.target.value)} placeholder="Enter Description" rows={4} cols={40}/>
        </div>
        <div className="creation-status-field">
            <label>Tracked Where

                { !trackedWhere &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <textarea type="text" onChange={(event)=>setTrackedWhere(event.target.value)} placeholder="Enter Tracked Where" rows={4} cols={40}/>
        </div>
        <div className="creation-footer">
            <button className="creation-cancel-btn" onClick={closeTabHandler}>Cancel</button>
            <button className="creation-add-btn" onClick={closeTabHandler}>Add</button>
        </div>
      </div>  )||




        tab=="Customer" && (
      <div className="creation-card form-modal" onClick={(e)=>e.stopPropagation()} >
        <div className="creation-card-header">
            <div>Create New Customer</div>
            <button className="creation-card-close-btn" onClick={closeTabHandler}>x</button>
        </div>
        <div className="creation-tsec-name-field">
            <label>Customer Name
                { !customerName &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setCustomerName(event.target.value)} placeholder="Enter Customer Name"/>
            
        </div>
        <div className="creation-build-version-field">
            <label> Contact Number
                { !contactNumber &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setContactNumber(event.target.value)} placeholder="Enter Contact Number"/>
        </div>
        <div className="creation-status-field">
            <label>Contact Address

                { !contactAddress &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setContactAddress(event.target.value)} placeholder="Enter Contact Address"/>
        </div>
        <div className="creation-build-version-field">
            <label>Countries
                { countriesArray.length==0 &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <select onChange={(event)=>setCountriesArray([...countriesArray, event.target.value])}>
                    {availableCountries.map((countryItem, index)=>
                        <option key={index} value={countryItem}>
                            {countryItem}
                        </option>
                    )}
                </select>
        </div>
        <div className="creation-status-field">
            <label>City

                { !city &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setCity(event.target.value)} placeholder="Enter City"/>
        </div>
        <div className="creation-status-field">
            <label>Zipcode

                { !zipcode &&
            <span style={{color:"red"}}>*</span>
            }
            </label>
            
            <input type="text" onChange={(event)=>setZipcode(event.target.value)} placeholder="Enter Zipcode"/>
        </div>
        <div className="creation-status-field">
            <label>Notes

            </label>
            
            <textarea type="text" onChange={(event)=>setNotes(event.target.value)} placeholder="Enter Notes(Optional)"/>
        </div>
        <div className="creation-footer">
            <button className="creation-cancel-btn" onClick={closeTabHandler}>Cancel</button>
            <button className="creation-add-btn" onClick={closeTabHandler}>Add</button>
        </div>
      </div>  )







    );
}

export default FormCreationTab