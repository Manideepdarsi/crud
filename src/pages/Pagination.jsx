import React, { useState } from "react";
import users from "./Data";
console.log(users);

const Pagination=()=>{
    let recordsPerPage=10;
    let[pages,setPages]=useState(1);
    let totalPages=Math.ceil(users.length/recordsPerPage);
    function getRecords(){
        let firstIndex=(pages-1)*totalPages;
        let lastIndex=firstIndex+totalPages;
        return users.slice(firstIndex,lastIndex)

    }
    let prevPage=()=>{
        if(pages>1){
            setPages(prev=>prev-1);
        }
    }

    let nextPage=()=>{
        if(pages<totalPages){
            setPages(next=>next+1);
        }
    }

    return <>
    {getRecords().map(res=><p key={res.id}>{res.name}</p>)}
    <button disabled={pages===1} onClick={ prevPage}>prev</button>
    <strong>{pages} of {totalPages}</strong>
    <button disabled={pages===totalPages} onClick={nextPage}>next</button>
    </>
}

export default Pagination