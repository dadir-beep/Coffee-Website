import { useState } from 'react'

import './App.css'
import Header from './components/Header/Header'
import About from './components/About/About'
import Menu from './components/Menu/Menu'
import Contacts from './components/Contacts/Contacts'
import Products from './components/Products/Products'
import Review from './components/Review/Review'
import Blogs from './components/Blogs/Blogs'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'







function App() {


  return (
    <>
      <Header />
      <About />
      <Menu />
      <Products />
      <Review />
      <Contacts />
      <Blogs />

      {/* <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<SignUp/>}/>
        </Routes>
      </BrowserRouter> */}



    </>

  )
}

export default App
