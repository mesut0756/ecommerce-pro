import React from 'react'

import Hero from '../Shop/Hero'
import Offers from '../Shop/Offers'
import Newcollection from '../Shop/Newcollection'
import Newsletter from '../Shop/Newsletter'
import Popular from '../Shop/Popular'

function Shop() {
  return (
    <div>
        <Hero />
        <Popular />
        <Offers />
        <Newcollection />
        <Newsletter />
        
    </div>
  )
}

export default Shop