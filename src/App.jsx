import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './home/Home';
import Error from './home/Error';
import './App.css'
import { Import } from 'lucide-react';

function App() {

  return (
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="*" element={<Error />} />
</Routes>
</BrowserRouter>
</>
  )
}

export default App
