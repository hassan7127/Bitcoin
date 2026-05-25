import React, { useContext } from 'react'
import './Nav.css'
import logo from '../../Assests/logo.png'
import arrow from '../../Assests/arrow_icon.png'
import { CoinContext } from '../../Context/CreateContext'
import {Link} from 'react-router-dom';


const Navbar = () => {

  const {setCurrency} = useContext(CoinContext);

  const currencyHandler = (event)=>{
     
    switch (event.target.value){
      case "usd" : {
        setCurrency({name: "usd", symbol: "$"});
        break
      }
      case "eur": {
        setCurrency({name : "eur", symbol: "€"})
        break;
      }
      case "pkr": {
        setCurrency({name : "pkr", symbol: "rs"})
        break;
      }

      default : {

      }
    }
  }

  return (
    <>
      <nav>
      <Link to={'/'}>
       <img src={logo} alt='logo'/>
       </Link>
      <ul>
        <Link to={'/'}><li className='home-li'>Home</li></Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      <div className='nav-right'>
          <select onChange={currencyHandler}>
            <option value='usd'>USD</option>
            <option value='eur'>EUR</option>
            <option value='pkr'>PKR</option>
          </select>

          <button className='nav-btn'>Sign up
          
           <img className='btn-img' src={arrow} alt='pic'/>
          </button>
      </div>
      
    </nav>
    <hr/>

    </>
  )
}

export default Navbar
