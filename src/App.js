import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Home from '../src/Pages/Home/Home'
import Coin from '../src/Pages/Coins/Coin'
import {Routes,Route} from 'react-router-dom'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div className='app'>
       <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/coin/:coinId' element={<Coin/>}/>
       </Routes>
       <Footer/>
    </div>
  )
}

export default App
