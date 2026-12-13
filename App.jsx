import { useState, useEffect } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import PathHeader from "./components/PathHeader.jsx"
import CreationHeader from "./components/CreationHeader.jsx"
import FilterHeader from "./components/FilterHeader.jsx"
import Table from "./components/Table.jsx";//for form tab
import Region from "./components/Region.jsx"
import Cwec from "./components/Cwec.jsx"
import Customer from "./components/Customer.jsx"
import Footer from "./components/Footer.jsx"
import PaginationFooter from "./components/PaginationFooter.jsx"

function App() {
    const [totalCount, setTotalCount]=useState(0)
    const [pageNumber, setPageNumber]=useState(1)
    const [pageSize, setPageSize]=useState(50)
    const [trigger, refresh ]=useState(0)
    const [data, setData] = useState([]);
    const [tab, setTab]=useState("Form")
    const [form, setForm]=useState("TSEC")
    const [search, setSearch]=useState("")//make it specific to few tabs
    const [sort, setSort]=useState(0)//TODO 0 for ascending, 1 for descending, remove this and verify against column filters there is no overall sort
    const [filteredData, setFilteredData]=useState([])
    const [GlobalFilters, setGlobalFilters]=useState({})
    const token=import.meta.env.VITE_DISCOVER_TOKEN

  

  

useEffect(()=>{
  refresh(trigger+1)
  console.log("trigger refreshed")
},[])


    

    //useEffect(() => {
      //console.log("hi use state getng triggered")
      //console.log("tab value", tab)
      
      //const searchedData=data.filter(dataItem=>dataItem.name.toLowerCase().includes(search.toLowerCase())) 
    //}, [trigger, tab]);//getting dta and updating if data changes


    useEffect(()=>{
      const filter=()=>{
      //tab, form , search, sort
        /*console.log("tab", tab)
        console.log("form", form)
        console.log("search", search)
        console.log("sort", sort)*/
        const tabbedData=data;
        const formedData=tabbedData;
        console.log("fd",formedData)
        /*const sortedData=sort==0?[...formedData].sort((a,b)=>a.name.localeCompare(b.name)):[...formedData].sort((a,b)=>b.name.localeCompare(a.name))
        if(sort==2){
          return formedData
        }else{
          return sortedData
        }*/
       return formedData
      }
      setFilteredData(filter())

    },[data, search, sort])
    

  return (
    <>
      <Header />
      <Sidebar />
      <div className="page-body">
      <PathHeader />
      <CreationHeader trigger={trigger} refresh={refresh} tab={tab} form={form}/>
      <FilterHeader tab={tab} setTab={setTab} form={form} setForm={setForm} search={search} setSearch={setSearch} setSort={setSort} />
      {tab=="Form" && <Table setTotalCount={setTotalCount} trigger={trigger} refresh={refresh} GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters} pageNumber={pageNumber} pageSize={pageSize}/>}
      { tab=="Region" && <Region  data={filteredData} trigger={trigger} refresh={refresh} tab={tab} GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters} />}
      {tab =="CWEC" && <Cwec setTotalCount={setTotalCount} data={filteredData} trigger={trigger} refresh={refresh} tab={tab} GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters} pageNumber={pageNumber} pageSize={pageSize}/>}
      {tab=="Customer" && <Customer setTotalCount={setTotalCount} data={filteredData} trigger={trigger} refresh={refresh} tab={tab} GlobalFilters={GlobalFilters} setGlobalFilters={setGlobalFilters} pageNumber={pageNumber} pageSize={pageSize}/>}
      </div>
      {tab!="Region" && <PaginationFooter totalCount={totalCount} pageNumber={pageNumber} pageSize={pageSize} setPageNumber={setPageNumber} setPageSize={setPageSize}/>}
      <Footer />
    </>
  );
}

export default App;