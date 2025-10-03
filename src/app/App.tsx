import React from 'react';
import Hero from './components/Hero';
import ProductosDestacados from './components/ProductosDestacados';
import Promociones from './components/Promociones';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProductosDestacados />
      <Promociones />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default App;
