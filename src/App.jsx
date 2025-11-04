import React from "react";
import{BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import GetUsers from "./pages/GetUsers";
import Error from "./pages/Error";
import AddUsers from "./pages/AddUsers";
import UpdateUsers from "./pages/UpdateUsers";
import ApiFetching from "./pages/ApiFetching";
// import Pagination from "./pages/Pagination";
import UpdatedPagination from "./pages/UpdatedPagination";
import SearchWeather from "./pages/SearchWeather";

const App=()=>{
  return<>
  <div>
    <SearchWeather/>
{/* <UpdatedPagination/> */}
  {/* <ApiFetching/> */}
  {/* <Pagination/>
     */}
    {/* <BrowserRouter>
    <Routes>
      <Route path="/" element={<GetUsers/>}/>
      <Route path="/add" element={<AddUsers/>}/>
        <Route path="/update/:id" element={<UpdateUsers/>}/>
      <Route path="*" element={ <Navigate to="/pagenotFound"/>}/>
      <Route path="/pagenotFound" element={<Error/>}/>
    </Routes>
    </BrowserRouter> */}

  </div>
  </>
}

export default App