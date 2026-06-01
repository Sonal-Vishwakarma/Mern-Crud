import React from 'react';
import Navbar from './component/Navbar';
import Home from './component/Home';

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      {/* <h1 className="text-3xl text-red-400">This is app Component</h1> */}
    </div>
  );
};

export default App;