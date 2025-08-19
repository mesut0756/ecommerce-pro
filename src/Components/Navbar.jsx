import './Navbar.css'
import { useState } from 'react';
import { Link, Links } from 'react-router-dom';


function Navbar() {
    const[menu,setMenu] = useState("shop")


  return (
    <div className='navbar'>

        <div className="navbar-left">
        <img src="https://marketplace.canva.com/EAGR4J_-jYM/2/0/1600w/canva-colorful-abstract-online-shop-free-logo-zxo07UzxTDw.jpg" alt="" />
        <p>SHOPPER</p>
        </div>

       
        <div className="navbar-center">
            <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration: 'none'}} to='/'>Shop</Link> {menu==="shop"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("men")}}><Link style={{textDecoration: 'none'}} to='/men'>Men</Link>{menu==="men"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("women")}}><Link style={{textDecoration: 'none'}} to='/women'>women</Link>{menu==="women"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration: 'none'}} to='/kids'>kids</Link>{menu==="kids"?<hr/>:<></>}</li>
        </div>
      

        <div className="navbar-right">
            <div className="login">
            <Link to='/Login'><button>Login</button></Link>

            </div>
            <Link to='/Cart'><img src="https://media.istockphoto.com/id/1206806317/vector/shopping-cart-icon-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=1RRQJs5NDhcB67necQn1WCpJX2YMfWZ4rYi1DFKlkNA=" alt="" /> </Link> 
            <div className="cart-count">0</div>
        </div>

    </div>
  )
}

export default Navbar