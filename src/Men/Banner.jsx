import React from 'react'
import './Banner.css'

function Banner() {
  return (
    <div className='banner'>
        <div className='banner-writings'>
        <h2>FLAT 50% OFF</h2>
        <p>
            <span className='orange'>12 </span>Hours
            <span className='orange'> 20 </span>Mins
        </p>
        <button>Explore now</button>

        </div>
        <div className="banner-image">
            <img src="https://png.pngtree.com/png-vector/20231024/ourmid/pngtree-handsome-young-man-with-black-leather-jacket-handsome-png-image_10215327.png" alt="" />
        </div>
    </div>
  )
}

export default Banner