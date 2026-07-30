import React, { useState } from 'react'
import './Header.css'
import logo from '../../assets/image.png'
import { Search } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import image2 from '../../assets/image2.png'
import { Menu } from 'lucide-react';

const Header = () => {
  const [open, setOpen] = useState(false)

  return (
    <div id='home' >

      <div className="row">
        <div className="col-md-12">
          <nav className='top-nav'>
            <img src={logo} alt="" className='img2' />
            <div className={`nav-links-wrapper ${open ? 'showNav' : ''}`}>
              <ul className='nav-links'>
                <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
                <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
                <li><a href="#product" onClick={() => setOpen(false)}>Products</a></li>
                <li><a href="#review" onClick={() => setOpen(false)}>Reviews</a></li>
                <li><a href="#contact" onClick={() => setOpen(false)}>Contacts</a></li>
                <li><a href="#blogs" onClick={() => setOpen(false)}>Blogs</a></li>
              </ul>
            </div>
            <div className='cart' >
              <Search className='nav-i' />
              <ShoppingCart className='nav-i' />
            </div>
            <div className="menu" onClick={() => setOpen(!open)}>
              <Menu />
            </div>
          </nav>
        </div>
      </div>




      <header className='hero-header'>
        <img src={image2} alt="" className='image' />
        <div className="hero-overlay">
          <div className="row hero-row">
            <div className="col-md-6">
              <div className='jaja'>
                <h1>FRESH COFFEE IN <br /> THE MORNING</h1>
                <br />
                <br />
                <p>The Perfect Brew: Discover the Rich and Flavorful <br /> World of Coffee with Our Expertly Roasted Beans and <br /> Blends.  </p>
                <br />
                <br />
                <button>Get Yours Now</button>
              </div>
            </div>
          </div>
        </div>
      </header>









    </div>
    //     Home
    // About
    // Products
    // Reviews
    // Contacts
    // Blogs
  )
}

export default Header