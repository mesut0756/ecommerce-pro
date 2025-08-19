import React from 'react'
import './Womencollection.css'
import Item from '../Shop/Item'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import womenClothes from '../assets/Women_Collection'

function Womencollection() {
  return (
    <div className='women-collection'>
        <div className="womencollection">
        <p>
            <span>showing 1-12</span> out of 36
        </p>
        <div className="womensort">
            <p>Sort by</p>
            <KeyboardArrowDownIcon />

        </div>
      
    </div>
    <div className='womenclothes'>
         {womenClothes.map((item, i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
        })}
    </div>

        <button className='explore'>Explore More</button>

    </div>
  )
}

export default Womencollection