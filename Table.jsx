import {useState, useEffect} from "react"
import DataRow from "./DataRow.jsx";
import ColumnFilter from "./ColumnFilter.jsx";
function Table({ trigger, refresh, GlobalFilters, setGlobalFilters , pageNumber, pageSize, setTotalCount}) {
    const [data, setData]=useState([])
  //only refresh this component if something is added deleted etc
console.log("Entered Table component")
  const token = import.meta.env.VITE_DISCOVER_TOKEN;
  
  async function getFormData() {
    try {
      const response = await fetch(
        "https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/tsec/getall",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Error! Error Status: ${response.status}`);
      }
      const discoverData = await response.json();
      
      setData(discoverData.data);
      setTotalCount(discoverData.data.length)
      //console.log("ddtc", discoverData.totalCount)
    } catch (err) {
      console.log(err.message);
    }
  }
  useEffect(()=>{
    getFormData()
  },[trigger])
  
  
  return (
    <div className="table-container">
      <table className="api-table">
        <thead>
          <tr>
            <th>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <div> TSEC Name </div>
                <ColumnFilter trigger={trigger} refresh={refresh} parameter="name" data={data} setData={setData} tab="Form" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}/>
              </div>
            </th>
            <th>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <div>Build Version </div>
                <ColumnFilter
                  parameter="version"
                  trigger={trigger} refresh={refresh} data={data} setData={setData} tab="Form"
                  GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
                />
              </div>
            </th>
            <th>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <div>State</div>{" "}
                <ColumnFilter
                  parameter="status"
                  trigger={trigger} refresh={refresh} data={data} setData={setData} tab="Form" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
                />
              </div>
            </th>
            <th>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <div> Warning Text </div>
                <ColumnFilter
                  parameter="warning"
                trigger={trigger}
                refresh={refresh} data={data} setData={setData} tab="Form" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
                />
              </div>
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(data) && data.length > 0 ? (
            data.map((singleItem) => {
              return (
                <DataRow
                  key={singleItem.id}
                  singleItem={singleItem}
                  tab="Form"
                />
              );
            })
          ) : (
            <tr>
              <td colSpan="5" className="no-content">
                ...Nothing to Display...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export default Table;
