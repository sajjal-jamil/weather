import React from 'react';
import {useNavigate} from 'react-router-dom';
import './home.css';

const Home = () => {
    const navigate=useNavigate();
    const handle=()=>{
     navigate('weather')
    };

  return (
    <div className='app'>
        <h1>Weather Forecast</h1>
        <p>Check the latest weather updates instantly 🌤️</p>
        <button onClick={handle}>Get Started</button>
      
    </div>
  )
}

export default  Home
