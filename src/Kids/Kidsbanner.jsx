import React from 'react'
import './Kidsbanner.css'

function Kidsbanner() {
  return (
    <div className='kidsbanner'>
        <div className='kidsbanner-writings'>
        <h2>FLAT 70% OFF</h2>
        <p>
            <span className='red'>16 </span>Hours
            <span className='red'> 30 </span>Mins
        </p>
        <button>Explore now</button>

        </div>
        <div className="kidsbanner-image">
            <img src="https://pngimg.com/d/children_PNG18045.png" alt="" />
        </div>
    </div>
  )
}

export default Kidsbanner