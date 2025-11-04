        import  React,{ useEffect } from "react"
        import axios from 'axios'
        import { useState } from "react";
        const GetUsers=()=>{
              let [users,setUsers]=useState([]);
           
        
            useEffect(()=>{
                axios.get("https://pixabay.com/api/?key={ KEY }&q=yellow+flowers&image_type=photo").then(res=>console.log(res)).catch(err=>console.log(err)
                )

            },[]);
             return <h1>this is users page</h1>
            
        }
        export default GetUsers

        // import  React,{ useEffect } from "react"
        // import axios from 'axios'
        // import { useState } from "react";
        // import { Link } from "react-router-dom";
        // const GetUsers=()=>{
        //     let [users,setUsers]=useState([]);

        
        //     useEffect(()=>{
        //         axios.get("http://localhost:1515/users").then(res=>setUsers(res.data) )


        //     });
        //     function deletes(id){
        //         console.log(id);
        //         axios.delete(`http://localhost:1515/users/${id}`)
        //         }
        //     return <>
        //     <h1>welcome to the CRUD Operations</h1>
        //     <link rel="stylesheet"  />
        //     <Link to={"/add"}>
        //     <button>Add</button>
        //     </Link>
        //     <table border={1} cellSpacing={1}>
        //         <thead>
        //             <tr>
        //                 <th>Id</th>
        //                 <th>name</th>
        //                 <th>Age</th>
        //                 <th>gender</th>
        //                 <th>Operations</th>
        //                 </tr>
        //             </thead>
        //             <tbody>
                    
        //                     {users.map((res,ind)=>{
        //                         return(<>
        //                 <tr key={ind+1}>
        //                             <td>{ind+1}</td>
        //                             <td>{res.name}</td>
        //                             <td>{res.age}</td>
        //                             <td>{res.gender}</td>
        //                             <td><Link to={`/update/${res.id}`}><button>Edit</button></Link><button onClick={()=>deletes(`${res.id}`)}>Delete</button></td>
        //                             </tr>
        //                             </>
        //                         )
                                
        //                     })}

                        
        //             </tbody>
                
        //     </table>
        //     </>
            
        // }
        // export default GetUsers