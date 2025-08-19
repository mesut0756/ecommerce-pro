
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import './Hero.css'

function Hero() {
  return (
    <div className='hero'>
        <div className="hero-left">
            <h2>NEW ARRIVALS ONLY</h2>

        <div className="hand-icon">
          <div className="hand">
          <p>new </p>
          <img src="https://images.emojiterra.com/google/noto-emoji/unicode-15/color/512px/1f44b.png" alt="" />
          </div>
          
        <p>collections</p>
        <p>for everyone</p>

        </div>
        
        
        <button className='btn'>Latest collection <ArrowForwardIcon /> </button>
        </div>

        <img src="https://png.pngtree.com/png-vector/20231108/ourmid/pngtree-curiosity-fashion-girl-png-image_10511716.png" alt="" />
    </div>
  )
}

export default Hero