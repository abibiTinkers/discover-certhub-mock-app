import { useEffect, useState } from "react";
import CustomerRow from "./CustomerRow.jsx";
import ColumnFilter from "./ColumnFilter.jsx";
function Customer({trigger, refresh, GlobalFilters, setGlobalFilters, pageNumber, pageSize, setTotalCount}){
    const [data, setData]=useState([])
    console.log("Entered customer componnet")
    const token = import.meta.env.VITE_DISCOVER_TOKEN;
    async function getCustomerData(){
    try {
      const response = await fetch("https://dfs.staging.pay-huddle.com/dpas-certhub/gateway/wo-api/api/v1/Customer/get-all",{
        method:'POST',
        headers:{
          'Authorization':`Bearer ${token}`,
          'Content-Type':'application/json'
        },
        body:JSON.stringify({userId: "3e5c9867-7672-4fe0-8a7c-ce8c6d74418a", isMyCustomers: true})
      });
      if (!response.ok) {
        throw new Error(`Error! Error Status: ${response.status}`);
      }
      const discoverData = await response.json();
      setData(discoverData.items);
      setTotalCount(discoverData.totalCount)
    } catch (err) {
      console.log(err.message);
    }
  }//.items.name, createdByName, contactNumber, country, city, zipcode

    
   useEffect(()=>{getCustomerData()},[trigger])
return(<div className="table-container">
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
                <div> Name </div>
                <ColumnFilter trigger={trigger} refresh={refresh} parameter="customer_name" data={data} setData={setData} tab="Customer" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}/>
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
                <div>Created By </div>
                <ColumnFilter
                  parameter="created_by"
                  trigger={trigger} refresh={refresh}
                  data={data} setData={setData} tab="Customer" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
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
                <div>Contact Number</div>{" "}
                <ColumnFilter
                  parameter="contact_number"
                  trigger={trigger} refresh={refresh}
                  data={data} setData={setData} tab="Customer" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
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
                <div> Country </div>
                <ColumnFilter
                  parameter="country"
                trigger={trigger}
                refresh={refresh}
                data={data} setData={setData} tab="Customer" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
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
                <div> City </div>
                <ColumnFilter
                  parameter="city"
                trigger={trigger}
                refresh={refresh}
                data={data} setData={setData} tab="Customer" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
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
                <div> Zipcode </div>
                <ColumnFilter
                  parameter="zipcode"
                trigger={trigger}
                refresh={refresh}
                data={data} setData={setData} tab="Customer" GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters}
                />
              </div>
            </th>

            <th>Actions</th>
          </tr>
        </thead>
                <tbody>
                    
                    {
                        Array.isArray(data) && data.length>0?
                            (
                                data.map((singleItem) => {
                                    return <CustomerRow key={singleItem.id} singleItem={singleItem} tab="Customer" />
                                })
                            )
                            :
                            (
                                <tr>
                                    
                                    <td colSpan="7" className="no-content">...Nothing to Display...</td>
                                </tr>
                            )


                    }
                </tbody>
            </table>
        </div>)
}
export default Customer;