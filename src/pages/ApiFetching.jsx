        import  React,{ useEffect } from "react"
        import axios from 'axios'
        import { useState } from "react";
        const ApiFetching=()=>{
              let[products,setProducts]=useState([]); 
              let [images,setImages]=useState([]);
              let[changes,setChanges]=useState("");
              let[changed,setChanged]=useState("");
              useEffect(()=>{
                fetch("https://fakestoreapi.com/products").then(res=>res.json()).then(res=>setProducts(res)
                ).catch(err=>console.log(err)
                )
                 axios.get(`https://pixabay.com/api/?key=52957909-ae772368d9f149ce9de583b55&q=${changed}&image_type=photo&pretty=true`).then(res=>setImages(res.data.hits)
                ).catch(err=>console.log(err)
                );
              },[changed]);
              let change=(e)=>{
                setChanges(e.target.value)
             }
             let imageChange=(e)=>{
                setChanged(e.target.value)
             }
             return <>
              <h1>api fetching</h1>
              <input type="text" placeholder="search your products" onChange={change} />
              {/* {products.filter(res=>res.title.toLowerCase().includes(changes)).map(res=>{<p key={res.id}>{res.title}</p>})} */}

              {
                products.filter(res=>res.title.toLowerCase().includes(changes)).map(res=> <p>{res.title}</p>)
              }

              <h1>image fetching</h1>
              <input type="text "  placeholder="search images" onChange={imageChange}/>
              {
                images.map(res=><img src={res.webformatURL}></img>)
              }
             </>

            
        }
        export default ApiFetching