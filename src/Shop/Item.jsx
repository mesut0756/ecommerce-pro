import React from 'react'
import { Link } from 'react-router-dom';
import './Item.css'

function Item({id, image, name, newPrice, oldPrice}) {
  return (
    <div className='item'> 
       <Link to={`/product/${id}`}>
          <img src={image} alt={name} />
        </Link>

        <p>{name}</p>

        <div className='item-price'>
        <div className="new-price">
        ${newPrice}
        </div>

        <div className="old-price">
        ${oldPrice}
        </div>
        </div>
    </div>
  )
}

export default Item