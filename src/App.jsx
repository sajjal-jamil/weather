import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import Weather from './components/weather';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/weather" element={<Weather />} />
    </Routes>
  );
};

export default App;
