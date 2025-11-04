import axios from "axios"
import React,{useState} from "react"
import { useNavigate } from "react-router-dom"




const AddUsers=()=>{
    let[values,setValues]=useState({name:""})
    let change=(e)=>{
        setValues({...values,[e.target.name]:e.target.value})
    }
    let x=useNavigate();
    let sendUsers=(e)=>{

      e.preventDefault();
        axios.post("http://localhost:1515/users",values).then(()=>x("/"))
        
    }
   return <>
    <h1>this is add user page</h1>
    <form action="">
        <input type="text " placeholder="enter username" name="name"  onChange={change}/>
        <input type="text"  placeholder="enter age" name="age" onChange={change}/>
        <input type="text" placeholder="gender"  name="gender" onChange={change }/>
        <button  onClick={sendUsers}>submit</button>
    </form>
    </>

}

export default AddUsers