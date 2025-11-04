
import axios from "axios";
import React ,{useState,useEffect}from "react";
const UpdatedPagination=()=>{
    let recordsPerPage=10;
    let[pages,setPages]=useState(1);
    let[data,getData]=useState([]);
    // let totalPages=Math.ceil(getData.length/recordsPerPage);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/posts").then(res=>{getData(res.data)}
        
        ).catch(err=>{console.log(err);
        })
    },[])
}
export default UpdatedPagination
