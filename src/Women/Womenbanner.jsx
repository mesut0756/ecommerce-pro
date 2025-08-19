import React from 'react'
import './Womenbanner.css'

function Womenbanner() {
  return (
    <div className='womenbanner'>
         <div className='banner-writing'>
        <h2>FLAT 50% OFF</h2>
        <p>
            <span className='orange'>12 </span>Hours
            <span className='orange'> 20 </span>Mins
        </p>
        <button>Explore now</button>

        </div>
        <div className="womenbanner-image">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/050/817/717/small_2x/fashion-young-woman-in-elegant-dress-model-posing-full-length-side-view-isolate-on-transparent-background-png.png" alt="" />
        </div>
    </div>
  )
}

export default Womenbanner