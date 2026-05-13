import React, { useEffect, useState } from 'react'
import './NewCollection.css'
import Item from '../Item/Item'

const NewCollection = () => {

  //8.22.00 from here 
  const [new_collection,setNew_collection] = useState([]);

  useEffect(()=>{ //new product that will be added from the admin panel will show there easy
    fetch('http://localhost:4001/newcollections')
    .then((response)=>response.json())
    .then((data)=>setNew_collection(data));
  },[])




  return (
    <div className='newcollections'>
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <div className="collection">
            {new_collection.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price}/>
            })}
        </div>
    </div>
  )
}

export default NewCollection