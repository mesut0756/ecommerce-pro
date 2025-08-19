import React from 'react'
import './Kidscollection.css'
import Item from '../Shop/Item'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import kidsClothes from '../assets/Kids_collection'

function Kidscollection() {
  return (
    <div className='kids-collection'>
        <div className="kidscollection">
        <p>
            <span>showing 1-12</span> out of 36
        </p>
        <div className="kidssort">
            <p>Sort by</p>
            <KeyboardArrowDownIcon />

        </div>
      
    </div>
    <div className='kidsclothes'>
         {kidsClothes.map((item, i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
        })}
    </div>

        <button className='explore'>Explore More</button>

    </div>
  )
}

export default Kidscollection