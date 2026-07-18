import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../Page/Home'
import About from '../Page/About'
import Shop from '../Page/Shop'

const Approutes = () => {
  return (
    <div>
        <Routes>
          <Route path="/home"element={<Home/>}> </Route>
          <Route path="/about"element={<About/>}> </Route>
          <Route path="/shop"element={<Shop/>}> </Route>
        </Routes>
    </div>
  )
}

export default Approutes
