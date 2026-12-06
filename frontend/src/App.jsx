import { useState } from 'react'
import { Route, Routes, Link } from "react-router-dom";
import NavBar from './components/NavBar';
import Home from './pages/Home';
import './App.css'
import PageNotFound from './pages/PageNotFound';
import BubbleSortPage from './pages/BubbleSortPage';

function App() {

  return (
    // <CacheProvider value={cache}>
    <div className="app-background">
      <NavBar />

      <br></br>
      <div>
        <Routes>
          {/* Even though some links live exclusively in the NavBar
        component, all <Routes> are instantiated in the 
          App.jsx file to ensure high-level compatibility. */}
          <Route class="FlexPath Final Project" path="/" element={<Home />} />
          <Route class="BubbleSort" path="/bubble-sort" element={<BubbleSortPage />} />
          <Route class="Page Not Found" path="/*?" element={<PageNotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App
