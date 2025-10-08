import React from 'react'
import Home from "./Pages/Home/Home"
import {Routes, Route} from 'react-router-dom'
import Login from "./Pages/Login/Login"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/home' element={<Home />} />
      </Routes>
      
    </div>
  )
}

export default App


// 1.18 mins
