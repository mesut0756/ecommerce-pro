import React from 'react'
import './Login.css'

function Login() {
  return (

    <div className="wrapper">

    <div className="loginSignup">
      <div className="signup">
      <h3>Sign Up</h3>

      </div>
      <div className="loginSignup-input">
      <input type="text" placeholder='Username' required/>
      <input type="text" placeholder='Email address' required/>
      <input type="text" placeholder='Password' required/>
    
      </div>

      <div className="Signup">
    <button>Continue</button>

      </div>

    <p>Already have an account? <span>Login here</span></p>

    <div className="loginSignup-agree">
    <input type="checkbox" required/>
    <p>By continuing i agree to the terms and privacy policy</p>
    </div>

    </div>
    
    </div>
  )
}

export default Login