import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import{BrowserRouter, Routes, Route} from 'react-router-dom'
import Calc from './calc'


function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Calc/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
