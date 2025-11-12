import React from 'react'
import { Routes, Route } from 'react-router-dom'
import About from '../Components/About'
import Explore from '../Components/Explore'
import Product from '../Components/Product'
import Gifting from '../Components/Gifting'
import Cadbury from '../Components/Cadbury'


const AddRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<About/>} />
      <Route path="/Explore" element={<Explore/>} />
      <Route path="/Product" element={<Product/>} />
      <Route path="/Gifting" element={<Gifting/>} />
      <Route path="/Cadbury" element={<Cadbury/>} />



    </Routes>
  )
}

export default AddRouter
