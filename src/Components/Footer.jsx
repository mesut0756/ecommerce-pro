import React from 'react'
import './Footer.css'
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

function Footer() {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src="https://marketplace.canva.com/EAGR4J_-jYM/2/0/1600w/canva-colorful-abstract-online-shop-free-logo-zxo07UzxTDw.jpg" alt="" />
            <p>SHOOPER</p>
        </div>
        <ul className="footer-links">
            <li>Company</li>
            <li>Product</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
        </ul>

            <div className="social-media">
                <div className="footer-icons">
               <InstagramIcon />
                </div>
                <div className="footer-icons">
                <PinterestIcon />
                </div>
                <div className="footer-icons">
                <WhatsAppIcon />
                </div>
            </div>

            <div className="footer-copyright">
                <hr />
                <p>Copyright @ 2023 - All Right Reserved</p>
            </div>
    </div>
  )
}

export default Footer