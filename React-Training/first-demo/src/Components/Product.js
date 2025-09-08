import React,{useState} from "react";

export default function Product(){
    const[product,setProduct]=useState({id:0,name:"",price:0});
    const [products, setProducts] =useState([]);//array of products

    function fnAdd(){
        setProduct((prev)=>
            [...prev,product]
        )
    }
return(

    <div className="container mt-5" style={{maxWidth:"300px"}}>
        <h2>Product Opertaions</h2>
        <br/>
        Id: <input type="number" id="id" placeholder="id"className="form-control" onChange={(e)=>setProduct((x)=>({...x,id:e.target.value}))}/>
        Name: <input type="text" name="name" placeholder="Product Name" className="form-control" onChange={(e)=>setProduct((x)=>({...x,name:e.target.value}))}value={product.name} />
        Price: <input type="number" name="price" placeholder="Product price" className="form-control" onChange={(e)=>setProduct((x)=>({...x,price:e.target.value}))}value={product.price} />
        <br/>
        <input type="button" value="Add" className="btn btn-success"/><br/>
        <input type="button" value="Update" className="btn btn-primary me-3"/> 
        <input type="button" value="Delete" className="btn btn-danger"/>
        <br/>
        
    </div>
)

}