    import axios from "axios"
    import React,{useEffect,useState} from "react"
    import { useNavigate, useParams } from "react-router-dom"
    const UpdateUsers=()=>{
        let {id}=useParams();
        let[values,setValues]=useState({name:"",age:"",gender:""});
        let navigate=useNavigate();
        let change =(e)=>{
            setValues({...values,[e.target.name]:e.target.value})
        }
        console.log(values);
        useEffect(()=>{
            axios.get(`http://localhost:1515/users/${id}`).then(res=>setValues(res.data))
        },[])
        function updateUser(e){
            e.preventDefault()
            axios.put(`http://localhost:1515/users/${id}`,values).then(()=>navigate("/"))
        }
        
    return<>
        <h1>Update Users page</h1>
        <form action="">
            <input type="text " placeholder="enter username" name="name"  onChange={change} value={values.name}/>
            <input type="text"  placeholder="enter age" name="age" onChange={change} value={values.age}/>
            <input type="text" placeholder="gender"  name="gender" onChange={change } value={values.gender}/>
            <button  onClick={updateUser}>submit</button>
        </form>
        </>

    }

    export default UpdateUsers