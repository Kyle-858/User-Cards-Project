import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Posts from './pages/Posts.jsx'

function App() {

  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path=":id" element={<Posts/>}/>
      </Routes>
    </Router>
  )
}

export default App
