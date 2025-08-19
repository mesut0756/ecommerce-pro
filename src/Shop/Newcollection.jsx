import React from 'react'
import './Newcollection.css'
import new_collection from '../assets/new_collection'
import Item from './Item'

function Newcollection() {
  return (
    <div className='new-collection'>
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <div className='collections'>
        {new_collection.map((item, i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
        })}
        </div>

    </div>
  )
}

export default Newcollection