import React from 'react'
import './Menscollection.css'
import mensClothes from '../assets/Men-collection'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Item from '../Shop/Item'

function Menscollection() {
  return (
    <div className='mens-collection'>
    <div className="menscollection">
        <p>
            <span>showing 1-12</span> out of 36
        </p>
        <div className="sort">
            <p>Sort by</p>
            <KeyboardArrowDownIcon />

        </div>
      
    </div>
    <div className='mensclothes'>
         {mensClothes.map((item, i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
        })}
    </div>

        <button className='explore'>Explore More</button>

    </div>
  )
}

export default Menscollection