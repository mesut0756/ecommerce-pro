import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './Components/Navbar'
import Shop from './Pages/Shop';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Login from './Pages/Login';
import Footer from './Components/Footer';
import Kids from './Pages/Kids';
import Women from './Pages/Women';
import Men from './Pages/Men';



function App() {
  return (
    
    <div>
      <BrowserRouter>
      <Navbar />

      <Routes>
      <Route path='/men' element={<Men />}/>
      <Route path='/women' element={<Women />}/>
      <Route path='/kids' element={<Kids />}/>
      <Route path='/' element={<Shop />}/>
      <Route path='/product' element={<Product />}/>
      <Route path='/ProductId' element={<Product />}/>
      <Route path='/Cart' element={<Cart />}/>
      <Route path='/Login' element={<Login />}/>
      
      </Routes>

      <Footer />
      
      </BrowserRouter>
      
    </div>
  )
}

export default App