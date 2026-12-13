import { useEffect, useState } from "react";
import CwecRow from "./CwecRow.jsx";
import ColumnFilter from "./ColumnFilter.jsx";
function Cwec({ trigger, refresh, GlobalFilters, setGlobalFilters, pageNumber, pageSize, setTotalCount }) {
  const [data, setData] = useState(0);
  //.items.Type= definitionType, Description: description, trackedWhere
  console.log("Entered cwec component");
  const token=import.meta.env.VITE_DISCOVER_TOKEN;
  async function getCwecData() {
    try {
      const response = await fetch(
        "https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/cwec/definitions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            certificationType: "CPV",
          }),
        },
      );
      if (!response.ok) {
        throw new Error(`Error! Error Status: ${response.status}`);
      }
      const discoverData = await response.json();
      
      setData(discoverData.items);
      setTotalCount(discoverData.totalCount)
      
    } catch (err) {
      console.log(err.message);
    }
  } //.items.Type= definitionType, Description: description, trackedWhere
useEffect(()=>{getCwecData()},[trigger])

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
                <div> Type </div>
                <ColumnFilter trigger={trigger} refresh={refresh} parameter="type" data={data} setData={setData} tab="CWEC" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}/>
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
                <div>Description </div>
                <ColumnFilter
                  parameter="description"
                  trigger={trigger} refresh={refresh} data={data} setData={setData} tab="CWEC" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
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
                <div>Tracked Where</div>{" "}
                <ColumnFilter
                  parameter="tracked_where"
                  trigger={trigger} refresh={refresh} data={data} setData={setData} tab="CWEC" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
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
                <CwecRow
                  key={singleItem.id}
                  singleItem={singleItem}
                  tab="CWEC"
                />
              );
            })
          ) : (
            <tr>
              <td colSpan="4" className="no-content">
                ...Nothing to Display...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export default Cwec;
