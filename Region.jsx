import { useEffect, useState } from "react";
import RegionRow from "./RegionRow.jsx";
import ColumnFilter from "./ColumnFilter.jsx";
function Region({ trigger, refresh, GlobalFilters ,setGlobalFilters }) {
  const [data, setData] = useState([]);
  console.log("Entered Region component")
  const token = import.meta.env.VITE_DISCOVER_TOKEN;

  async function getRegionData(){
      try {
          const response = await fetch("https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/region/regions",{
            method:'GET',
            headers:{
              'Authorization':`Bearer ${token}`,
              'Content-Type':'application/json'
            }
          });
          if (!response.ok) {
            throw new Error(`Error! Error Status: ${response.status}`);
          }
          const discoverData = await response.json();
          setData(discoverData.data);
    
        } catch (err) {
          console.log(err.message);
        }
    } //name, countries, pdMembers
    useEffect(()=>{
    getRegionData()
  },[trigger])
  return (
    <div className="cards-grid">
    {data.map((row, index) => (
    <div key={index} >
      <RegionRow singleItem={row} tab="Region"/>
    </div>
  ))}
</div>
  );
}
export default Region;
