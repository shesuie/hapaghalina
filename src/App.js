import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Dishes from './components/Dishes';
import DishDetail from './components/DishDetail';
import Stories from './components/Stories';
import StoryDetail from './components/StoryDetail';
import About from './components/About';
import Visit from './components/Visit';
import { restaurant } from './data';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dishes" element={<Dishes />} />
            <Route path="/dishes/:slug" element={<DishDetail />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/stories/:slug" element={<StoryDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/visit" element={<Visit />} />
          </Routes>
        </main>
        <Footer restaurant={restaurant} />
      </div>
    </BrowserRouter>
  );
}

export default App;
